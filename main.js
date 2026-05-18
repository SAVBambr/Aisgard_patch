/* ============================================================
   AISGARD — main.js
   Поиск на главной странице — перенаправляет в каталог
   Подключать ТОЛЬКО на index.html после store.js:
   <script src="store.js"></script>
   <script src="main.js"></script>
   ============================================================ */

(function () {

  document.addEventListener('DOMContentLoaded', () => {

    const searchInput = document.querySelector('.search-input');
    if (!searchInput) return;

    /* При нажатии Enter — переходим в каталог с запросом */
    searchInput.addEventListener('keydown', e => {
      if (e.key === 'Enter') {
        const query = searchInput.value.trim();
        if (query) {
          // Сохраняем запрос чтобы каталог его подхватил
          sessionStorage.setItem('aisgard_search', query);
          window.location.href = 'catalog.html';
        }
      }
    });

    /* Показываем живые подсказки под строкой поиска */
    const wrapper = searchInput.closest('.search-wrapper');
    let dropdown;

    function getDropdown() {
      if (!dropdown) {
        dropdown = document.createElement('div');
        dropdown.style.cssText = `
          position: absolute;
          top: calc(100% + 6px);
          left: 0; right: 0;
          background: #fff;
          border: 1.5px solid #E5E7EB;
          border-radius: 10px;
          box-shadow: 0 8px 32px rgba(28,35,51,0.12);
          z-index: 200;
          overflow: hidden;
          font-family: 'Inter', sans-serif;
        `;
        wrapper.style.position = 'relative';
        wrapper.appendChild(dropdown);
      }
      return dropdown;
    }

    function hideDropdown() {
      if (dropdown) dropdown.style.display = 'none';
    }

    searchInput.addEventListener('input', () => {
      const query = searchInput.value.trim();
      if (!query) { hideDropdown(); return; }

      const words   = query.toLowerCase().split(/\s+/);
      const matches = PRODUCTS.filter(p => {
        const hay = (p.name + ' ' + p.brand).toLowerCase();
        return words.every(w => hay.includes(w));
      }).slice(0, 6);

      const dd = getDropdown();

      if (matches.length === 0) {
        dd.innerHTML = `<div style="padding:14px 16px;color:#6B7280;font-size:13px">Ничего не найдено</div>`;
        dd.style.display = 'block';
        return;
      }

      dd.innerHTML = matches.map(p => `
        <div class="search-suggestion" onclick="goToProduct('${p.url}', '${encodeURIComponent(p.name)}')"
          style="
            display:flex;align-items:center;gap:12px;
            padding:10px 16px;cursor:pointer;
            border-bottom:1px solid #F3F4F6;
            transition:background 0.1s;
          "
          onmouseover="this.style.background='#F4F4F6'"
          onmouseout="this.style.background=''"
        >
          <img src="${p.img}" style="width:36px;height:36px;object-fit:contain;border-radius:6px;background:#EFF6FF;padding:4px" onerror="this.style.opacity='0'">
          <div style="flex:1;min-width:0">
            <div style="font-size:13px;font-weight:500;color:#1C2333;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${p.name}</div>
            <div style="font-size:12px;color:#6B7280">${formatPrice(p.price)}</div>
          </div>
        </div>
      `).join('') + `
        <div onclick="goToSearch('${encodeURIComponent(query)}')"
          style="
            padding:11px 16px;text-align:center;
            font-size:13px;color:#2563EB;font-weight:600;
            cursor:pointer;background:#F8FAFF;
            transition:background 0.1s;
          "
          onmouseover="this.style.background='#EFF6FF'"
          onmouseout="this.style.background='#F8FAFF'"
        >
          Смотреть все результаты (${matches.length})
        </div>
      `;
      dd.style.display = 'block';
    });

    /* Закрыть при клике вне */
    document.addEventListener('click', e => {
      if (!wrapper.contains(e.target)) hideDropdown();
    });

    /* Закрыть при Escape */
    searchInput.addEventListener('keydown', e => {
      if (e.key === 'Escape') hideDropdown();
    });

  });

  /* ---- Переходы ---- */
  window.goToProduct = function(url) {
    window.location.href = url;
  };

  window.goToSearch = function(encodedQuery) {
    sessionStorage.setItem('aisgard_search', decodeURIComponent(encodedQuery));
    window.location.href = 'catalog.html';
  };

})();
