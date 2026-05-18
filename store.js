/* ============================================================
   AISGARD — store.js
   База данных товаров + корзина + избранное через localStorage
   Подключать на ВСЕХ страницах: <script src="store.js"></script>
   ============================================================ */

/* ===================== ТОВАРЫ ===================== */
const PRODUCTS = [
  {
    id: 1,
    name: 'Холодильник Side-by-side Samsung rs64r5331b4',
    brand: 'Samsung',
    category: 'холодильное',
    isPart: false,
    price: 85277,
    rating: 5.0,
    reviewCount: 3,
    img: 'img/холодильник_1.png',
    url: 'product.html?id=1'
  },
  {
    id: 2,
    name: 'Холодильник Samsung rb37a5000sa',
    brand: 'Samsung',
    category: 'холодильное',
    isPart: false,
    price: 64990,
    rating: 4.8,
    reviewCount: 12,
    img: 'img/х2-1.png',
    url: 'product.html?id=2',
          // Добавить:
    specs: [
      { name: 'Гарантия',                        value: '2 года' },
      { name: 'Общий объём',                     value: '387 л'  },
      { name: 'Объём холодильной камеры',        value: '269 л'  },
      { name: 'Объём морозильной камеры',        value: '118 л'  },
      { name: 'Разморозка холодильной камеры',   value: 'No frost' },
      { name: 'Разморозка морозильной камеры',   value: 'No frost' },
    ],
    specsExtra: [
      { name: 'Высота',  value: '201 см' },
      { name: 'Ширина',  value: '59,5 см'  },
      { name: 'Глубина', value: '65 см'  },
    ],
    gallery: [
      'img/х2-1.png',
      'img/х2-2.png',
      'img/х2-3.png',
      'img/х2-4.png',
    ]
    
  },
  {
    id: 3,
    name: 'Холодильник Side-by-side Samsung rs61r5001m9',
    brand: 'Samsung',
    category: 'холодильное',
    isPart: false,
    price: 112500,
    rating: 4.9,
    reviewCount: 7,
    img: 'img/х3-1.png',
    url: 'product.html?id=3',
      // Добавить:
    specs: [
      { name: 'Гарантия',                        value: '2 года' },
      { name: 'Общий объём',                     value: '366 л'  },
      { name: 'Объём холодильной камеры',        value: '279 л'  },
      { name: 'Объём морозильной камеры',        value: '87 л'  },
      { name: 'Разморозка холодильной камеры',   value: 'No frost' },
      { name: 'Разморозка морозильной камеры',   value: 'No frost' },
    ],
    specsExtra: [
      { name: 'Высота',  value: '203 см' },
      { name: 'Ширина',  value: '60 см'  },
      { name: 'Глубина', value: '66 см'  },
    ],
    gallery: [
      'img/х3-1.png',
      'img/х3-2.png',
      'img/х3-3.png',
      'img/х3-4.png',
      'img/х3-5.png',
    ]

  },
  {
    id: 4,
    name: 'Холодильник Bosch с нижней морозильной камерой kgn39xw30u',
    brand: 'Bosch',
    category: 'холодильное',
    isPart: false,
    price: 78400,
    rating: 4.7,
    reviewCount: 5,
    img: 'img/х4-1.png',
    url: 'product.html?id=4',
      // Добавить:
    specs: [
      { name: 'Гарантия',                        value: '2 года' },
      { name: 'Общий объём',                     value: '366 л'  },
      { name: 'Объём холодильной камеры',        value: '279 л'  },
      { name: 'Объём морозильной камеры',        value: '87 л'  },
      { name: 'Разморозка холодильной камеры',   value: 'No frost' },
      { name: 'Разморозка морозильной камеры',   value: 'No frost' },
    ],
    specsExtra: [
      { name: 'Высота',  value: '203 см' },
      { name: 'Ширина',  value: '60 см'  },
      { name: 'Глубина', value: '66 см'  },
    ],
    gallery: [
      'img/х4-1.png',
      'img/х4-2.png',
      'img/х4-3.png',
    ]
    

    
  },
  {
    id: 5,
    name: 'Холодильник Bosch с морозильной камерой широкий kgn55vl21u',
    brand: 'Bosch',
    category: 'холодильное',
    isPart: false,
    price: 95000,
    rating: 4.6,
    reviewCount: 8,
    img: 'img/x5-1.png',
    url: 'product.html?id=5',
    // Добавить:
    specs: [
      { name: 'Гарантия',                        value: '2 года' },
      { name: 'Общий объём',                     value: '366 л'  },
      { name: 'Объём холодильной камеры',        value: '279 л'  },
      { name: 'Объём морозильной камеры',        value: '87 л'  },
      { name: 'Разморозка холодильной камеры',   value: 'No frost' },
      { name: 'Разморозка морозильной камеры',   value: 'No frost' },
    ],
    specsExtra: [
      { name: 'Высота',  value: '203 см' },
      { name: 'Ширина',  value: '60 см'  },
      { name: 'Глубина', value: '66 см'  },
    ],
    gallery: [
      'img/x5-1.png',
      'img/x5-2.png',
      'img/x5-3.png',
      'img/x5-4.png',
      'img/x5-5.png',
    ]

    
  },
  {
    id: 6,
    name: 'Холодильник Bosch с морозильной камерой kgn56lb31u',
    brand: 'Bosch',
    category: 'холодильное',
    isPart: false,
    price: 89990,
    rating: 4.8,
    reviewCount: 4,
    img: 'img/х6-1.png',
    url: 'product.html?id=6',
    // Добавить:
    specs: [
      { name: 'Гарантия',                        value: '2 года' },
      { name: 'Общий объём',                     value: '366 л'  },
      { name: 'Объём холодильной камеры',        value: '279 л'  },
      { name: 'Объём морозильной камеры',        value: '87 л'  },
      { name: 'Разморозка холодильной камеры',   value: 'No frost' },
      { name: 'Разморозка морозильной камеры',   value: 'No frost' },
    ],
    specsExtra: [
      { name: 'Высота',  value: '203 см' },
      { name: 'Ширина',  value: '60 см'  },
      { name: 'Глубина', value: '66 см'  },
    ],
    gallery: [
      'img/х6-1.png',
      'img/х6-2.png',
      'img/х6-3.png',
    ]

  },
  {
    id: 7,
    name: 'Электрическая плита GEFEST 5140 0031 белый',
    brand: 'Bosch',
    category: 'тепловое',
    isPart: false,
    price: 19499,
    rating: 5.0,
    reviewCount: 2,
    img: 'img/п1-1.png',
    url: 'product.html?id=7',
    // Добавить:
    specs: [
      { name: 'Гарантия',                        value: '2 года' },
      { name: 'Конфорок',                        value: '3 шт'  },
      { name: 'Объём духовки',                   value: '55 л'  },
      { name: 'Очистка',                         value: 'гидролизная'  },
      { name: 'Панель',                          value: 'эмалированная сталь' },
      { name: 'Подсветка духовки',               value: 'есть' },
    ],
    specsExtra: [
      { name: 'Высота',  value: '50 см' },
      { name: 'Ширина',  value: '85 см'  },
      { name: 'Глубина', value: '58,5 см'  },
    ],
    gallery: [
      'img/п1-1.png',
      'img/п1-2.png',
      'img/п1-3.png',
      'img/п1-4.png',
    ]

  },
  {
    id: 8,
    name: 'Электрическая плита Indesit ISV5F1HX серебристый',
    brand: 'Bosch',
    category: 'тепловое',
    isPart: false,
    price: 34999,
    rating: 4.5,
    reviewCount: 6,
    img: 'img/п2-1.png',
    url: 'product.html?id=8',
    // Добавить:
    specs: [
      { name: 'Гарантия',                        value: '2 года' },
      { name: 'Конфорок',                        value: '3 шт'  },
      { name: 'Объём духовки',                   value: '55 л'  },
      { name: 'Очистка',                         value: 'гидролизная'  },
      { name: 'Панель',                          value: 'эмалированная сталь' },
      { name: 'Подсветка духовки',               value: 'есть' },
    ],
    specsExtra: [
      { name: 'Высота',  value: '203 см' },
      { name: 'Ширина',  value: '60 см'  },
      { name: 'Глубина', value: '66 см'  },
    ],
    gallery: [
      'img/п2-1.png',
      'img/п2-2.png',
      'img/п2-3.png',
      'img/п2-4.png',
      'img/п2-5.png',
    ]

  },
  {
    id: 9,
    name: 'Электрическая плита Aceline EC50-L02 белый',
    brand: 'Bosch',
    category: 'тепловое',
    isPart: false,
    price: 54200,
    rating: 4.9,
    reviewCount: 9,
    img: 'img/п3-1.png',
    url: 'product.html?id=9',
    // Добавить:
    specs: [
      { name: 'Гарантия',                        value: '2 года' },
      { name: 'Конфорок',                        value: '3 шт'  },
      { name: 'Объём духовки',                   value: '55 л'  },
      { name: 'Очистка',                         value: 'гидролизная'  },
      { name: 'Панель',                          value: 'эмалированная сталь' },
      { name: 'Подсветка духовки',               value: 'есть' },
    ],
    specsExtra: [
      { name: 'Высота',  value: '203 см' },
      { name: 'Ширина',  value: '60 см'  },
      { name: 'Глубина', value: '66 см'  },
    ],
    gallery: [
      'img/п3-1.png',
      'img/п3-2.png',
      'img/п3-3.png',
      'img/п3-4.png',
    ]

  },
  {
    id: 10,
    name: 'Электрическая плита GEFEST ES 510M001 коричневый',
    brand: 'Samsung',
    category: 'тепловое',
    isPart: false,
    price: 21199,
    rating: 4.7,
    reviewCount: 11,
    img: 'img/п4-1.png',
    url: 'product.html?id=10',
        // Добавить:
    specs: [
      { name: 'Гарантия',                        value: '2 года' },
      { name: 'Конфорок',                        value: '3 шт'  },
      { name: 'Объём духовки',                   value: '55 л'  },
      { name: 'Очистка',                         value: 'гидролизная'  },
      { name: 'Панель',                          value: 'эмалированная сталь' },
      { name: 'Подсветка духовки',               value: 'есть' },
    ],
    specsExtra: [
      { name: 'Высота',  value: '203 см' },
      { name: 'Ширина',  value: '60 см'  },
      { name: 'Глубина', value: '66 см'  },
    ],
    gallery: [
      'img/п4-1.png',
      'img/п4-2.png',
      'img/п4-3.png',
    ]


  },
  {
    id: 11,
    name: 'Электрическая плита GEFEST EC 6543М1 черный',
    brand: 'Samsung',
    category: 'тепловое',
    isPart: false,
    price: 42499,
    rating: 5.0,
    reviewCount: 4,
    img: 'img/п5-1.png',
    url: 'product.html?id=11',
    // Добавить:
    specs: [
      { name: 'Гарантия',                        value: '2 года' },
      { name: 'Конфорок',                        value: '3 шт'  },
      { name: 'Объём духовки',                   value: '55 л'  },
      { name: 'Очистка',                         value: 'гидролизная'  },
      { name: 'Панель',                          value: 'эмалированная сталь' },
      { name: 'Подсветка духовки',               value: 'есть' },
    ],
    specsExtra: [
      { name: 'Высота',  value: '203 см' },
      { name: 'Ширина',  value: '60 см'  },
      { name: 'Глубина', value: '66 см'  },
    ],
    gallery: [
      'img/п5-1.png',
      'img/п5-2.png',
      'img/п5-3.png',
      'img/п5-4.png',
    ]

  },
  {
    id: 12,
    name: 'Конвекционная печь КПП-4-1/2Э',
    brand: 'Samsung',
    category: 'тепловое',
    isPart: false,
    price: 85502,
    rating: 4.6,
    reviewCount: 15,
    img: 'img/п6-1.png',
    url: 'product.html?id=12',
    // Добавить:
    specs: [
      { name: 'Гарантия',                        value: '2 года' },
      { name: 'Панель управления',               value: 'электромеханическая'  },
      { name: 'Материал изготовления камеры',    value: 'эмаль'  },
      { name: 'Количество двигателей',           value: '1'  },
      { name: 'Количество уровней',              value: '4' },
      { name: 'Пароувлажнение',                  value: 'есть' },
    ],
    specsExtra: [
      { name: 'Высота',  value: '52 см' },
      { name: 'Ширина',  value: '76,5 см'  },
      { name: 'Глубина', value: '51,4 см'  },
    ],
    gallery: [
      'img/п6-1.png',
    ]


  },
  {
    id: 13,
    name: 'Панель для холодильника Smeg SBS63XDF',
    brand: 'Smeg',
    category: 'холодильное',
    isPart: true,
    price: 5600,
    rating: 5.0,
    reviewCount: 3,
    img: 'img/панель.png',
    url: 'product.html?id=13',
    // Добавить:
    specs: [
      { name: 'Гарантия',                        value: '2 года' },
      { name: 'Панель управления',               value: 'электромеханическая'  },
      { name: 'Материал изготовления камеры',    value: 'эмаль'  },
      { name: 'Количество двигателей',           value: '1'  },
      { name: 'Количество уровней',              value: '4' },
      { name: 'Пароувлажнение',                  value: 'есть' },
    ],
    specsExtra: [
      { name: 'Высота',  value: '52 см' },
      { name: 'Ширина',  value: '76,5 см'  },
      { name: 'Глубина', value: '51,4 см'  },
    ],
    gallery: [
    ]
    
  },
  {
    id: 14,
    name: 'Панель ящика для холодильника Smeg SBS63XDF 470x185',
    brand: 'Smeg',
    category: 'холодильное',
    isPart: true,
    price: 5600,
    rating: 4.0,
    reviewCount: 2,
    img: 'img/ящик.png',
    url: 'product.html?id=14'
  },
  {
    id: 15,
    name: 'Реле к холодильникам РКТ-2',
    brand: 'РКТ',
    category: 'холодильное',
    isPart: true,
    price: 439,
    rating: 5.0,
    reviewCount: 8,
    img: 'img/реле.png',
    url: 'product.html?id=15'
  },
  {
    id: 16,
    name: 'Блок мониторинга температуры AISGARD',
    brand: 'AISGARD',
    category: 'холодильное',
    isPart: true,
    price: 15000,
    rating: 4.5,
    reviewCount: 6,
    img: 'img/блок.png',
    url: 'product.html?id=16'
  },

  {
    id: 17,
    name: 'Поглотитель запаха в холодильнике',
    brand: 'AISGARD',
    category: 'аксессуары',
    isPart: true,
    price: 437,
    rating: 5,
    reviewCount: 12,
    img: 'img/запах_1.png',
    url: 'product.html?id=17',
    // Добавить:
    specs: [
      { name: 'Количество в комплекте',          value: '3 шт' },
      { name: 'Совместимость',                   value: 'универсальный'  },
      { name: 'Материал наполнителя',            value: 'уголь'  },
      { name: 'Цвет',                            value: 'белый/желтый'  },
      { name: 'Страна',                          value: 'китай' },
      { name: 'Вес',                             value: '120 г' },
    ],
    specsExtra: [
      { name: 'Высота',  value: '19 см' },
      { name: 'Ширина',  value: '5 см'  },
      { name: 'Глубина', value: '15 см'  },
    ],
    gallery: [
      'img/запах_1.png',
      'img/запах_2.png',
      'img/запах_3.png',
    ]

  },

  {
    id: 18,
    name: 'Планка для холодильника декоративная',
    brand: 'AISGARD',
    category: 'аксессуары',
    isPart: true,
    price: 246,
    rating: 5,
    reviewCount: 3,
    img: 'img/планка.png',
    url: 'product.html?id=18',
    // Добавить:
    specs: [
      { name: 'Назначение',                      value: 'держатель для соусов' },
      { name: 'Объем',                           value: '1 л'  },
      { name: 'Гарантия',                        value: '6 месяцев'  },
      { name: 'Материал корпуса',                value: 'пластик'  },
      { name: 'Страна',                          value: 'Россия' },
      { name: 'Цвет',                            value: 'Белый' },
    ],
    specsExtra: [
      { name: 'Высота',  value: '7 см' },
      { name: 'Ширина',  value: '7,2 см'  },
      { name: 'Глубина', value: '15,5 см'  },
    ],
    gallery: [
      'img/планка.png',
    ]

  },

  {
    id: 19,
    name: 'Контейнер для продуктов',
    brand: 'AISGARD',
    category: 'аксессуары',
    isPart: true,
    price: 246,
    rating: 5,
    reviewCount: 3,
    img: 'img/контейнер.png',
    url: 'product.html?id=19',
    // Добавить:
    specs: [
      { name: 'Контейнеров в комплекте',         value: '1' },
      { name: 'Цвет',                            value: 'прозрачный'  },
      { name: 'Гарантия',                        value: '2 года'  },
      { name: 'Материал корпуса',                value: 'боросиликатное стекло'  },
      { name: 'Страна',                          value: 'Китай' },
      { name: 'Цвет',                            value: 'Прозрачный' },
    ],
    specsExtra: [
      { name: 'Высота',  value: '6 см' },
      { name: 'Ширина',  value: '17,5 см'  },
      { name: 'Глубина', value: '12,9 см'  },
    ],
    gallery: [
      'img/контейнер.png',
      'img/контейнер_2.png',
      'img/контейнер_3.png',
    ]

  },

  {
    id: 20,
    name: 'Набор досок разделочных',
    brand: 'AISGARD',
    category: 'аксессуары',
    isPart: true,
    price: 1241,
    rating: 4,
    reviewCount: 117,
    img: 'img/доска.png',
    url: 'product.html?id=20',
    // Добавить:
    specs: [
      { name: 'Материал корпуса',                value: 'бамбук' },
      { name: 'Предметов в наборе',              value: '3 шт'  },
      { name: 'Гарантия',                        value: '2 года'  },
      { name: 'Материал корпуса',                value: 'боросиликатное стекло'  },
      { name: 'Страна',                          value: 'Китай' },
      { name: 'Цвет',                            value: 'Дерево' },
    ],
    specsExtra: [
      { name: 'Высота',  value: '35 см' },
      { name: 'Ширина',  value: '25 см'  },
    ],
    gallery: [
      'img/доска.png',
      'img/доска_2.png',
      'img/доска_3.png',
    ]

  },

  {
    id: 21,
    name: 'Изотермический контейнер',
    brand: 'AISGARD',
    category: 'аксессуары',
    isPart: true,
    price: 1314,
    rating: 4,
    reviewCount: 7,
    img: 'img/сумка.png',
    url: 'product.html?id=21',
    // Добавить:
    specs: [
      { name: 'Материал корпуса',                value: 'бамбук' },
      { name: 'Предметов в наборе',              value: '3 шт'  },
      { name: 'Гарантия',                        value: '2 года'  },
      { name: 'Материал корпуса',                value: 'боросиликатное стекло'  },
      { name: 'Страна',                          value: 'Китай' },
      { name: 'Цвет',                            value: 'Дерево' },
    ],
    specsExtra: [
      { name: 'Высота',  value: '35 см' },
      { name: 'Ширина',  value: '25 см'  },
    ],
    gallery: [
      'img/сумка.png',
      'img/сумка_2.png',
      'img/сумка_3.png',
    ]

  }



  

];

/* ===================== КОРЗИНА ===================== */

function getCart() {
  try {
    return JSON.parse(localStorage.getItem('aisgard_cart')) || [];
  } catch { return []; }
}

function saveCart(cart) {
  localStorage.setItem('aisgard_cart', JSON.stringify(cart));
  updateCartBadge();
}

function addToCart(productId) {
  const cart = getCart();
  const existing = cart.find(item => item.id === productId);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ id: productId, qty: 1 });
  }
  saveCart(cart);
  showCartToast();
}

function removeFromCart(productId) {
  const cart = getCart().filter(item => item.id !== productId);
  saveCart(cart);
}

function updateCartQty(productId, qty) {
  const cart = getCart();
  const item = cart.find(i => i.id === productId);
  if (item) {
    item.qty = Math.max(1, qty);
    saveCart(cart);
  }
}

function getCartTotal() {
  return getCart().reduce((sum, item) => {
    const product = PRODUCTS.find(p => p.id === item.id);
    return sum + (product ? product.price * item.qty : 0);
  }, 0);
}

function getCartCount() {
  return getCart().reduce((sum, item) => sum + item.qty, 0);
}

/* ===================== ИЗБРАННОЕ ===================== */

function getFavorites() {
  try {
    return JSON.parse(localStorage.getItem('aisgard_favorites')) || [];
  } catch { return []; }
}

function saveFavorites(favs) {
  localStorage.setItem('aisgard_favorites', JSON.stringify(favs));
  updateFavBadge();
}

function toggleFavorite(productId) {
  const favs = getFavorites();
  const idx = favs.indexOf(productId);
  if (idx === -1) {
    favs.push(productId);
    showFavToast(true);
  } else {
    favs.splice(idx, 1);
    showFavToast(false);
  }
  saveFavorites(favs);
  return idx === -1; // true = добавлено
}

function isFavorite(productId) {
  return getFavorites().includes(productId);
}

/* ===================== БЕЙДЖИ НА ИКОНКАХ NAV ===================== */

function updateCartBadge() {
  const count = getCartCount();
  document.querySelectorAll('.cart-badge').forEach(el => {
    el.textContent = count;
    el.style.display = count > 0 ? 'flex' : 'none';
  });
}

function updateFavBadge() {
  const count = getFavorites().length;
  document.querySelectorAll('.fav-badge').forEach(el => {
    el.textContent = count;
    el.style.display = count > 0 ? 'flex' : 'none';
  });
}

/* ===================== ТОСТЫ ===================== */

function showCartToast() {
  showToast('Товар добавлен в корзину', '🛒');
}

function showFavToast(added) {
  showToast(added ? 'Добавлено в избранное' : 'Удалено из избранного', added ? '♥' : '♡');
}

function showToast(text, icon) {
  let toast = document.getElementById('store-toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'store-toast';
    toast.style.cssText = `
      position: fixed;
      bottom: 28px;
      right: 28px;
      background: #1C2333;
      color: #fff;
      padding: 12px 20px;
      border-radius: 10px;
      font-family: 'Inter', sans-serif;
      font-size: 14px;
      font-weight: 500;
      display: flex;
      align-items: center;
      gap: 8px;
      box-shadow: 0 8px 32px rgba(0,0,0,0.2);
      z-index: 9999;
      opacity: 0;
      transform: translateY(8px);
      transition: opacity 0.2s, transform 0.2s;
      pointer-events: none;
    `;
    document.body.appendChild(toast);
  }
  toast.innerHTML = `<span>${icon}</span><span>${text}</span>`;
  toast.style.opacity = '1';
  toast.style.transform = 'translateY(0)';
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(8px)';
  }, 2500);
}

/* ===================== УТИЛИТЫ ===================== */

function formatPrice(price) {
  return price.toLocaleString('ru-RU') + ' ₽';
}

function renderStars(rating) {
  let html = '';
  for (let i = 1; i <= 5; i++) {
    if (i <= Math.floor(rating)) {
      html += '<span class="tile-star" style="color:#F59E0B">★</span>';
    } else if (i - rating < 1 && i - rating > 0) {
      html += '<span class="tile-star" style="color:#F59E0B;opacity:0.5">★</span>';
    } else {
      html += '<span class="tile-star" style="color:#D1D5DB">★</span>';
    }
  }
  return html;
}

/* ===================== ИНИЦИАЛИЗАЦИЯ ===================== */

document.addEventListener('DOMContentLoaded', () => {
  updateCartBadge();
  updateFavBadge();

  // Добавляем бейджи к иконкам корзины и профиля в nav если их нет
  document.querySelectorAll('a[href="cart.html"].nav-icon').forEach(link => {
    if (!link.querySelector('.cart-badge')) {
      link.style.position = 'relative';
      const badge = document.createElement('span');
      badge.className = 'cart-badge';
      badge.style.cssText = `
        position: absolute;
        top: 4px; right: 4px;
        width: 17px; height: 17px;
        background: #EF4444;
        color: #fff;
        border-radius: 50%;
        font-size: 10px;
        font-weight: 700;
        display: none;
        align-items: center;
        justify-content: center;
        font-family: 'Inter', sans-serif;
        line-height: 1;
      `;
      link.appendChild(badge);
    }
  });

  updateCartBadge();
});

/* Плавный скролл для всех якорных ссылок */
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', e => {
      const target = document.querySelector(link.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });
});

/* ===================== ПОЛЬЗОВАТЕЛИ ===================== */

const USERS = [
  {
    login: '+79168030043',
    password: '1111',
    name: 'Мария'
  }
];

/* ===================== СЕССИЯ ===================== */

function getCurrentUser() {
  try {
    return JSON.parse(localStorage.getItem('aisgard_user')) || null;
  } catch { return null; }
}

function logout() {
  localStorage.removeItem('aisgard_user');
  window.location.href = 'login.html';
}

function requireAuth() {
  if (!getCurrentUser()) {
    window.location.href = 'login.html';
  }
}

/* ===================== ЗАКАЗЫ ===================== */

function getOrders() {
  try {
    return JSON.parse(localStorage.getItem('aisgard_orders')) || [];
  } catch { return []; }
}

function saveOrder(cartItems, address, payment) {
  const orders = getOrders();
  const now    = new Date();

  const items = cartItems.map(item => {
    const p = PRODUCTS.find(pr => pr.id === item.id);
    return p ? { id: p.id, name: p.name, img: p.img, price: p.price, qty: item.qty } : null;
  }).filter(Boolean);

  const total = items.reduce((sum, i) => sum + i.price * i.qty, 0);

  orders.unshift({
    id:      Date.now(),
    date:    now.toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' }),
    items,
    total,
    address,
    payment,
    status:  'accepted'
  });

  localStorage.setItem('aisgard_orders', JSON.stringify(orders));
}
