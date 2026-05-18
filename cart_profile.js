/* ============================================================
   AISGARD — cart_profile.js
   Корзина, избранное, каталог, профиль, заказы, авторизация
   ============================================================ */

/* ===================== КОРЗИНА — cart.html ===================== */

function initCartPage() {
  if (!document.getElementById('cartList')) return;
  renderCartPage();
}

function renderCartPage() {
  const cart    = getCart();
  const list    = document.getElementById('cartList');
  const empty   = document.getElementById('cartEmpty');
  const toolbar = document.querySelector('.cart-toolbar');

  if (!list) return;

  if (cart.length === 0) {
    list.innerHTML = '';
    list.style.display = 'none';
    if (empty)   empty.style.display   = 'flex';
    if (toolbar) toolbar.style.display = 'none';
    updateCartSummary();
    return;
  }

  if (empty)   empty.style.display   = 'none';
  if (toolbar) toolbar.style.display = '';
  list.style.display = '';

  list.innerHTML = cart.map(item => {
    const p = PRODUCTS.find(pr => pr.id === item.id);
    if (!p) return '';
    const total = formatRub(p.price * item.qty);
    return `
      <div class="cart-item" data-id="${p.id}" data-price="${p.price}">
        <label class="custom-check item-check">
          <input type="checkbox" class="item-checkbox" checked onchange="updateCartSummary()">
          <span class="check-box"></span>
        </label>
        <div class="item-img">
          <img src="${p.img}" alt="${p.name}" onerror="this.style.opacity='0'">
        </div>
        <div class="item-body">
          <p class="item-name">${p.name}</p>
          <p class="item-sku">Арт. ${p.id}</p>
          <div class="item-bottom">
            <div class="item-qty">
              <button class="qty-btn" onclick="cartChangeQty(${p.id}, -1)">−</button>
              <span class="qty-val" id="qty-${p.id}">${item.qty}</span>
              <button class="qty-btn" onclick="cartChangeQty(${p.id}, 1)">+</button>
            </div>
            <p class="item-price" id="price-${p.id}">${total}</p>
          </div>
        </div>
        <button class="btn-item-delete" onclick="cartDeleteItem(${p.id})" title="Удалить">
          <svg viewBox="0 0 20 20" fill="none"><path d="M4 4l12 12M16 4L4 16" stroke-width="1.6" stroke-linecap="round"/></svg>
        </button>
      </div>
    `;
  }).join('');

  updateCartSummary();
  syncSelectAll();
}

function cartChangeQty(id, delta) {
  const cart = getCart();
  const item = cart.find(i => i.id === id);
  if (!item) return;
  item.qty = Math.max(1, item.qty + delta);
  saveCart(cart);
  const qtyEl   = document.getElementById('qty-' + id);
  const priceEl = document.getElementById('price-' + id);
  const p = PRODUCTS.find(pr => pr.id === id);
  if (qtyEl)   qtyEl.textContent   = item.qty;
  if (priceEl && p) priceEl.textContent = formatRub(p.price * item.qty);
  updateCartSummary();
}

function cartDeleteItem(id) {
  const el = document.querySelector(`.cart-item[data-id="${id}"]`);
  if (!el) return;
  el.style.transition = 'opacity 0.25s, transform 0.25s';
  el.style.opacity    = '0';
  el.style.transform  = 'translateX(20px)';
  setTimeout(() => {
    removeFromCart(id);
    renderCartPage();
  }, 250);
}

function updateCartSummary() {
  const checkedBoxes = document.querySelectorAll('.item-checkbox:checked');
  let total = 0, count = 0;

  checkedBoxes.forEach(cb => {
    const itemEl = cb.closest('.cart-item');
    if (!itemEl) return;
    const id   = parseInt(itemEl.dataset.id);
    const cart = getCart();
    const item = cart.find(i => i.id === id);
    const p    = PRODUCTS.find(pr => pr.id === id);
    if (item && p) {
      total += p.price * item.qty;
      count += item.qty;
    }
  });

  const DISCOUNT_FIXED = 799;
  const discount = count > 0 ? DISCOUNT_FIXED : 0;
  const final    = total - discount;

  const set = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
  set('summaryCountLabel', count + ' ' + pluralItem(count));
  set('summaryTotal',      formatRub(total));
  set('summaryDiscount',   '−' + formatRub(discount));
  set('summaryFinal',      formatRub(final));

  const noteEl = document.getElementById('summaryDiscountNote');
  if (noteEl) noteEl.style.display = discount ? '' : 'none';

  const totalQty = getCartCount();
  const badge = document.getElementById('cartBadge');
  if (badge) {
    badge.textContent   = totalQty;
    badge.style.display = totalQty > 0 ? '' : 'none';
  }

  syncSelectAll();
}

window.toggleSelectAll = function(master) {
  document.querySelectorAll('.item-checkbox').forEach(cb => {
    cb.checked = master.checked;
  });
  updateCartSummary();
};

window.deleteSelected = function() {
  const toDelete = [];
  document.querySelectorAll('.item-checkbox:checked').forEach(cb => {
    const itemEl = cb.closest('.cart-item');
    if (itemEl) toDelete.push(parseInt(itemEl.dataset.id));
  });
  toDelete.forEach(id => removeFromCart(id));
  renderCartPage();
};

function syncSelectAll() {
  const all     = document.querySelectorAll('.item-checkbox');
  const checked = document.querySelectorAll('.item-checkbox:checked');
  const master  = document.getElementById('selectAll');
  if (!master) return;
  master.checked       = all.length > 0 && checked.length === all.length;
  master.indeterminate = checked.length > 0 && checked.length < all.length;
}

window.applyPromo = function() {
  const val = document.getElementById('promoInput')?.value.trim().toUpperCase();
  const msg = document.getElementById('promoMsg');
  if (!msg) return;
  if (val === 'AISGARD10') {
    msg.textContent = '✓ Промокод применён: скидка 10%';
    msg.className   = 'promo-msg promo-msg--ok';
  } else if (!val) {
    msg.textContent = 'Введите промокод';
    msg.className   = 'promo-msg promo-msg--err';
  } else {
    msg.textContent = 'Промокод не найден';
    msg.className   = 'promo-msg promo-msg--err';
  }
};

/* ===================== ИЗБРАННОЕ — profile.html ===================== */

function initProfileFavorites() {
  const grid = document.querySelector('#tab-favorites .fav-grid');
  if (!grid) return;
  renderProfileFavorites();
}

function renderProfileFavorites() {
  const grid  = document.querySelector('#tab-favorites .fav-grid');
  const count = document.querySelector('.fav-count');
  if (!grid) return;

  const favIds   = getFavorites();
  const favItems = favIds.map(id => PRODUCTS.find(p => p.id === id)).filter(Boolean);

  if (favItems.length === 0) {
    grid.innerHTML = '<p style="color:var(--text-muted);padding:24px 0;grid-column:1/-1">Избранное пусто</p>';
    if (count) count.textContent = '0 товаров в избранном';
    return;
  }

  if (count) count.textContent = favItems.length + ' ' + pluralFav(favItems.length) + ' в избранном';

  grid.innerHTML = favItems.map(p => `
    <div class="fav-card" data-id="${p.id}">
      <button class="btn-tile-wish fav-heart fav-heart--active" title="Убрать из избранного"
        onclick="profileRemoveFav(${p.id})">
        <svg viewBox="0 0 24 24" fill="#EF4444">
          <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"
            stroke="#EF4444" stroke-width="1.8" stroke-linejoin="round"/>
        </svg>
      </button>
      <div class="fav-img-wrap">
        <img src="${p.img}" alt="${p.name}" onerror="this.style.opacity='0'">
      </div>
      <div class="fav-info">
        <p class="fav-category">${p.isPart ? 'Запчасти' : p.brand}</p>
        <p class="fav-name">${p.name}</p>
        <p class="fav-desc">${p.brand} · ${p.category}</p>
        <div class="fav-foot">
          <p class="fav-price">${formatRub(p.price)}</p>
          <button class="btn-fav-cart" title="В корзину" onclick="profileAddToCart(${p.id}, this)">
            <svg viewBox="0 0 20 20" fill="none">
              <path d="M6 2L3 6v12a2 2 0 002 2h10a2 2 0 002-2V6l-3-4z" stroke-width="1.6" stroke-linejoin="round"/>
              <line x1="3" y1="6" x2="17" y2="6" stroke-width="1.5"/>
              <path d="M13 9a3 3 0 01-6 0" stroke-width="1.5" stroke-linecap="round"/>
            </svg>
          </button>
        </div>
      </div>
    </div>
  `).join('');
}

window.profileRemoveFav = function(id) {
  toggleFavorite(id);
  renderProfileFavorites();
};

window.profileAddToCart = function(id, btn) {
  addToCart(id);
  btn.style.transform = 'scale(1.25)';
  setTimeout(() => { btn.style.transform = ''; }, 200);
};

window.clearFavorites = function() {
  if (!confirm('Очистить всё избранное?')) return;
  localStorage.removeItem('aisgard_favorites');
  updateFavBadge();
  renderProfileFavorites();
};

/* ===================== ЗАКАЗЫ — profile.html ===================== */

function initProfileOrders() {
  const container = document.getElementById('ordersContainer');
  if (!container) return;
  renderProfileOrders();
}

function renderProfileOrders() {
  const container = document.getElementById('ordersContainer');
  if (!container) return;

  const orders = getOrders();

  if (orders.length === 0) {
    container.innerHTML = `
      <div style="text-align:center; padding:40px 0; color:#6B7280;">
        <p style="font-size:16px; font-weight:500; margin-bottom:16px;">Заказов пока нет</p>
        <a href="catalog.html" class="btn btn--primary">Перейти в каталог</a>
      </div>
    `;
    return;
  }

  container.innerHTML = orders.map(order => {
    const paymentLabel = order.payment === 'card' ? 'Картой' : 'Наличными курьеру';
    const itemsHtml = order.items.map(item => `
      <div class="order">
        <div class="order__img-wrap">
          <img class="order__img" src="${item.img}" alt="${item.name}" onerror="this.style.opacity='0'">
        </div>
        <div class="order__info">
          <p class="order__date">Заказ от ${order.date}</p>
          <p class="order__name">${item.name}${item.qty > 1 ? ' × ' + item.qty : ''}</p>
          <p class="order__feature"><span class="check">✓</span> ${paymentLabel}</p>
          <p class="order__feature"><span class="check">✓</span> ${order.address}</p>
        </div>
        <p class="order__price">${formatRub(item.price * item.qty)}</p>
      </div>
    `).join('<div class="divider"></div>');

    return `
      <div style="margin-bottom:24px;">
        ${itemsHtml}
        <div class="tracker">
          <p class="tracker__label">Состояние заказа:</p>
          <div class="tracker__steps">
            <div class="step step--done">
              <div class="step__dot"></div>
              <p class="step__name">Принят</p>
              <p class="step__time">${order.date}</p>
            </div>
            <div class="step__line"></div>
            <div class="step">
              <div class="step__dot"></div>
              <p class="step__name">В сборке</p>
              <p class="step__time"></p>
            </div>
            <div class="step__line"></div>
            <div class="step">
              <div class="step__dot"></div>
              <p class="step__name">В пути</p>
              <p class="step__time"></p>
            </div>
            <div class="step__line"></div>
            <div class="step">
              <div class="step__dot"></div>
              <p class="step__name">Доставлен</p>
              <p class="step__time"></p>
            </div>
          </div>
        </div>
        <div class="divider"></div>
        <div style="text-align:right; padding:12px 0; font-weight:700; font-size:16px;">
          Итого: ${formatRub(order.total)}
        </div>
      </div>
    `;
  }).join('<div class="divider" style="margin:24px 0;"></div>');
}

/* ===================== КНОПКИ В КАТАЛОГЕ / КАРТОЧКЕ ===================== */

function initProductPage() {
  const btnCart = document.querySelector('.btn-add-cart');
  const btnWish = document.querySelector('.btn-wishlist');
  if (!btnCart && !btnWish) return;

  const params = new URLSearchParams(location.search);
  const id     = parseInt(params.get('id'));
  if (!id) return;

  if (btnCart) {
    btnCart.addEventListener('click', () => {
      addToCart(id);
      btnCart.style.transform = 'scale(1.04)';
      setTimeout(() => { btnCart.style.transform = ''; }, 200);
    });
  }

  if (btnWish) {
    updateWishBtn(btnWish, isFavorite(id));
    btnWish.addEventListener('click', () => {
      const added = toggleFavorite(id);
      updateWishBtn(btnWish, added);
    });
  }
}

function updateWishBtn(btn, active) {
  const path = btn.querySelector('svg path');
  if (path) {
    path.setAttribute('fill',   active ? '#EF4444' : 'none');
    path.setAttribute('stroke', active ? '#EF4444' : 'currentColor');
  }
  btn.title = active ? 'Убрать из избранного' : 'В избранное';
}

/* ===================== ВСПОМОГАТЕЛЬНЫЕ ФУНКЦИИ ===================== */

function formatRub(n) {
  return n.toLocaleString('ru-RU') + ' ₽';
}

function pluralItem(n) {
  const m = n % 10, c = n % 100;
  if (m === 1 && c !== 11) return 'товар';
  if ([2,3,4].includes(m) && ![12,13,14].includes(c)) return 'товара';
  return 'товаров';
}

function pluralFav(n) {
  const m = n % 10, c = n % 100;
  if (m === 1 && c !== 11) return 'товар';
  if ([2,3,4].includes(m) && ![12,13,14].includes(c)) return 'товара';
  return 'товаров';
}

/* ===================== ИНИЦИАЛИЗАЦИЯ ===================== */

document.addEventListener('DOMContentLoaded', () => {
  initCartPage();
  initProfileFavorites();
  initProfileOrders();
  initProductPage();
});

/* ===================== CHECKOUT ===================== */

window.toggleCardFields = function() {
  const payment = document.querySelector('input[name="payment"]:checked');
  const fields  = document.getElementById('cardFields');
  if (!payment || !fields) return;
  if (payment.value === 'card') {
    fields.classList.add('active');
  } else {
    fields.classList.remove('active');
  }
};

window.submitOrder = function() {
  const payment = document.querySelector('input[name="payment"]:checked');
  const address = document.getElementById('deliveryAddress').value.trim();
  const policy  = document.getElementById('policyCheck').checked;

  if (!payment) { alert('Выберите способ оплаты'); return; }
  if (!address) { alert('Введите адрес доставки'); return; }
  if (!policy)  { alert('Подтвердите обработку персональных данных'); return; }

  if (payment.value === 'card') {
    const number = document.getElementById('cardNumber').value.trim();
    const date   = document.getElementById('cardDate').value.trim();
    const cvv    = document.getElementById('cardCvv').value.trim();
    if (!number || !date || !cvv) { alert('Заполните данные карты'); return; }
  }

  // Сохраняем заказ перед очисткой корзины
  const cartItems = getCart();
  saveOrder(cartItems, address, payment.value);

  localStorage.removeItem('aisgard_cart');
  renderCartPage();
  closeCheckoutModal();

  document.getElementById('successOverlay').classList.add('active');
};

window.closeSuccessPopup = function() {
  document.getElementById('successOverlay').classList.remove('active');
  document.body.classList.remove('modal-open');
};

window.addEventListener('click', (e) => {
  if (e.target.classList.contains('checkout-overlay')) closeCheckoutModal();
  if (e.target.classList.contains('success-overlay'))  closeSuccessPopup();
});

window.openCheckoutModal = function() {
  const modal = document.getElementById('checkoutModal');
  if (!modal) return;
  modal.classList.add('active');
  document.body.classList.add('modal-open');
  toggleCardFields();
};

window.closeCheckoutModal = function() {
  const modal = document.getElementById('checkoutModal');
  if (!modal) return;
  modal.classList.remove('active');
  document.body.classList.remove('modal-open');
};
