/* ============================================================
   AISGARD — catalog.js
   Поиск, фильтрация, рендер карточек, корзина, избранное
   ============================================================ */

/* ---- Состояние всех фильтров (единый объект) ---- */
const filters = {
  query:      '',
  partsOnly:  false,
  minPrice:   0,
  maxPrice:   120000,
  cat:        '',
  brand:      '',
  rating:     0
};

const MAX_PRICE = 120000;

/* ---- Получить отфильтрованные товары ---- */
function getFiltered() {
  return PRODUCTS.filter(p => {

    // Поиск по словам
    if (filters.query.trim()) {
      const words = filters.query.trim().toLowerCase().split(/\s+/);
      const hay   = (p.name + ' ' + p.brand).toLowerCase();
      if (!words.every(w => hay.includes(w))) return false;
    }

    // Только запчасти
    if (filters.partsOnly && !p.isPart) return false;

    // Цена
    if (p.price < filters.minPrice || p.price > filters.maxPrice) return false;

    // Категория
    if (filters.cat   && p.category !== filters.cat)   return false;

    // Бренд
    if (filters.brand && p.brand    !== filters.brand)  return false;

    // Рейтинг
    if (p.rating < filters.rating) return false;

    return true;
  });
}

/* ---- Рендер одной карточки ---- */
function renderCard(p) {
  const inFav = isFavorite(p.id);
  return `
    <div class="product-tile" data-id="${p.id}">
      <div class="tile-img">
        <img src="${p.img}" alt="${p.name}" onerror="this.style.opacity='0'">
      </div>
      <div class="tile-body">
        <p class="tile-price">${formatPrice(p.price)}</p>
        <p class="tile-name">${p.name}</p>
        <div class="tile-rating">
          <span class="tile-star">★</span>
          <span class="tile-rating-val">${p.rating.toFixed(1)}</span>
          <span class="tile-rating-count">(${p.reviewCount})</span>
        </div>
      </div>
      <div class="tile-actions">
        <a href="${p.url}${filters.cat ? '&cat=' + filters.cat : ''}" class="btn-detail">ПОДРОБНЕЕ</a>
        <div class="tile-icons">
          <button class="btn-tile-cart" title="В корзину" onclick="handleAddToCart(${p.id}, this)">
            <svg viewBox="0 0 20 20" fill="none"><path d="M6 2L3 6v12a2 2 0 002 2h10a2 2 0 002-2V6l-3-4z" stroke-width="1.6" stroke-linejoin="round"/><line x1="3" y1="6" x2="17" y2="6" stroke-width="1.5"/><path d="M13 9a3 3 0 01-6 0" stroke-width="1.5" stroke-linecap="round"/></svg>
          </button>
          <button class="btn-tile-wish ${inFav ? 'btn-tile-wish--active' : ''}" title="${inFav ? 'Убрать из избранного' : 'В избранное'}" onclick="handleToggleFav(${p.id}, this)">
            <svg viewBox="0 0 24 24" fill="${inFav ? '#EF4444' : 'none'}">
              <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"
                stroke="${inFav ? '#EF4444' : 'currentColor'}" stroke-width="1.8" stroke-linejoin="round"/>
            </svg>
          </button>
        </div>
      </div>
    </div>
  `;
}

/* ---- Рендер всей сетки ---- */
function renderGrid() {
  const filtered = getFiltered();
  const grid     = document.getElementById('catalogGrid');
  const countEl  = document.getElementById('catalogCount');
  const emptyEl  = document.getElementById('catalogEmpty');

  if (!grid) return;

  if (filtered.length === 0) {
    grid.innerHTML = '';
    if (emptyEl) emptyEl.style.display = 'block';
    if (countEl) countEl.textContent = '0 товаров найдено';
    return;
  }

  if (emptyEl) emptyEl.style.display = 'none';
  if (countEl) countEl.textContent = `${filtered.length} ${pluralProduct(filtered.length)} найдено`;

  let html = '';
  for (let i = 0; i < filtered.length; i += 3) {
    const row = filtered.slice(i, i + 3);
    html += `<div class="catalog-row">${row.map(renderCard).join('')}</div>`;
  }
  grid.innerHTML = html;
}

/* ---- Склонение ---- */
function pluralProduct(n) {
  if (n % 10 === 1 && n % 100 !== 11) return 'товар';
  if ([2,3,4].includes(n % 10) && ![12,13,14].includes(n % 100)) return 'товара';
  return 'товаров';
}

/* ---- Обработчики кнопок карточки ---- */
window.handleAddToCart = function(id, btn) {
  addToCart(id);
  btn.style.transform = 'scale(1.25)';
  setTimeout(() => { btn.style.transform = ''; }, 200);
};

window.handleToggleFav = function(id, btn) {
  const added = toggleFavorite(id);
  const path  = btn.querySelector('svg path');
  if (path) {
    path.setAttribute('fill',   added ? '#EF4444' : 'none');
    path.setAttribute('stroke', added ? '#EF4444' : 'currentColor');
  }
  btn.classList.toggle('btn-tile-wish--active', added);
};

/* ===================== ИНИЦИАЛИЗАЦИЯ ===================== */

document.addEventListener('DOMContentLoaded', () => {

  // Читаем категорию из URL и применяем фильтр
  const urlParams = new URLSearchParams(location.search);
  const catFromUrl = urlParams.get('cat');
  if (catFromUrl) {
    filters.cat = catFromUrl;
    const chip = document.querySelector(`#filterCategories .chip[data-cat="${catFromUrl}"]`);
    if (chip) {
      document.querySelectorAll('#filterCategories .chip').forEach(c => c.classList.remove('chip--active'));
      chip.classList.add('chip--active');
    }
  }

  renderGrid();

  /* ---- Поиск ---- */
  const searchInput = document.getElementById('catalogSearch');
  if (searchInput) {
    searchInput.addEventListener('input', () => {
      filters.query = searchInput.value.trim();
      renderGrid();
    });
    searchInput.addEventListener('keyup', () => {
      filters.query = searchInput.value.trim();
      renderGrid();
    });
  }

  /* ---- Тоггл «Только запчасти» ---- */
  const partsToggle = document.getElementById('partsToggle');
  if (partsToggle) {
    partsToggle.addEventListener('change', () => {
      filters.partsOnly = partsToggle.checked;
      renderGrid();
    });
  }

  /* ---- Кнопка фильтра — открывает попап ---- */
  const filterBtn = document.getElementById('filterBtn');
  if (filterBtn) {
    filterBtn.addEventListener('click', () => openPopup('filterPopup'));
  }

  /* ---- Ползунок цены ---- */
  const minInput  = document.getElementById('priceMin');
  const maxInput  = document.getElementById('priceMax');
  const minLabel  = document.getElementById('priceMinLabel');
  const maxLabel  = document.getElementById('priceMaxLabel');
  const rangeFill = document.getElementById('rangeFill');

  function updateRange() {
    let lo = parseInt(minInput.value);
    let hi = parseInt(maxInput.value);
    if (lo > hi - 500) { lo = hi - 500; minInput.value = lo; }
    const pctLo = (lo / MAX_PRICE) * 100;
    const pctHi = (hi / MAX_PRICE) * 100;
    rangeFill.style.left  = pctLo + '%';
    rangeFill.style.width = (pctHi - pctLo) + '%';
    minLabel.textContent  = lo.toLocaleString('ru-RU') + ' ₽';
    maxLabel.textContent  = hi.toLocaleString('ru-RU') + ' ₽';
    filters.minPrice = lo;
    filters.maxPrice = hi;
  }

  if (minInput && maxInput) {
    minInput.value = 0;
    maxInput.value = MAX_PRICE;
    minInput.addEventListener('input', updateRange);
    maxInput.addEventListener('input', updateRange);
    updateRange();
  }

  /* ---- Чипы (категория, бренд, рейтинг) ---- */
  function initChips(containerId, filterKey) {
    const container = document.getElementById(containerId);
    if (!container) return;
    container.addEventListener('click', e => {
      const chip = e.target.closest('.chip');
      if (!chip) return;
      container.querySelectorAll('.chip').forEach(c => c.classList.remove('chip--active'));
      chip.classList.add('chip--active');
      if (filterKey === 'rating') {
        filters.rating = parseFloat(chip.dataset.rating) || 0;
      } else {
        filters[filterKey] = chip.dataset[filterKey] || '';
      }
    });
  }

  initChips('filterCategories', 'cat');
  initChips('filterBrands',     'brand');
  initChips('filterRating',     'rating');

});

/* ===================== ПОПАП ===================== */

function openPopup(id) {
  document.getElementById(id).classList.add('popup-open');
  document.body.classList.add('popup-lock');
}

function closePopup(id) {
  document.getElementById(id).classList.remove('popup-open');
  if (!document.querySelector('.popup-overlay.popup-open')) {
    document.body.classList.remove('popup-lock');
  }
}

function closePopupOnOverlay(e, id) {
  if (e.target === e.currentTarget) closePopup(id);
}

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    document.querySelectorAll('.popup-overlay.popup-open').forEach(el => closePopup(el.id));
  }
});

/* ---- Применить фильтры ---- */
window.applyFilters = function() {
  closePopup('filterPopup');
  renderGrid();
};

/* ---- Сбросить фильтры ---- */
window.resetFilters = function() {
  filters.minPrice = 0;
  filters.maxPrice = MAX_PRICE;
  filters.cat      = '';
  filters.brand    = '';
  filters.rating   = 0;

  const minInput = document.getElementById('priceMin');
  const maxInput = document.getElementById('priceMax');
  if (minInput) minInput.value = 0;
  if (maxInput) maxInput.value = MAX_PRICE;

  const rangeFill = document.getElementById('rangeFill');
  const minLabel  = document.getElementById('priceMinLabel');
  const maxLabel  = document.getElementById('priceMaxLabel');
  if (rangeFill) { rangeFill.style.left = '0%'; rangeFill.style.width = '100%'; }
  if (minLabel)  minLabel.textContent = '0 ₽';
  if (maxLabel)  maxLabel.textContent = MAX_PRICE.toLocaleString('ru-RU') + ' ₽';

  ['filterCategories', 'filterBrands', 'filterRating'].forEach(id => {
    const chips = document.querySelectorAll(`#${id} .chip`);
    chips.forEach((c, i) => c.classList.toggle('chip--active', i === 0));
  });

  renderGrid();
};
