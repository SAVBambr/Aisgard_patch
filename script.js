/* ===================== POPUP JS ===================== */
/* Добавить в <script> тег в index.html (или отдельным файлом popup.js) */

function openPopup(id) {
  document.getElementById(id).classList.add('popup-open');
  document.body.classList.add('popup-lock');
}

function closePopup(id) {
  document.getElementById(id).classList.remove('popup-open');
  // Если оба закрыты — разблокируем скролл
  const anyOpen = document.querySelector('.popup-overlay.popup-open');
  if (!anyOpen) document.body.classList.remove('popup-lock');
}

function closePopupOnOverlay(e, id) {
  if (e.target === e.currentTarget) closePopup(id);
}

// Закрытие по Escape
document.addEventListener('keydown', function(e) {
  if (e.key === 'Escape') {
    document.querySelectorAll('.popup-overlay.popup-open').forEach(function(el) {
      closePopup(el.id);
    });
  }
});

// Привязка кнопок «Получить консультацию»
document.querySelectorAll('.btn-consult, .btn-cta-submit').forEach(function(btn) {
  btn.addEventListener('click', function(e) {
    e.preventDefault();
    openPopup('popupForm');
  });
});

// Маска телефона
var phoneInput = document.getElementById('cPhone');
if (phoneInput) {
  phoneInput.addEventListener('input', function() {
    var val = this.value.replace(/\D/g, '');
    if (val.startsWith('8')) val = '7' + val.slice(1);
    if (val.startsWith('7') && val.length > 1) {
      val = '+7 (' + val.slice(1,4) + ') ' + val.slice(4,7) + '-' + val.slice(7,9) + '-' + val.slice(9,11);
    } else if (val.length > 0) {
      val = '+' + val;
    }
    this.value = val.trim();
  });
}

// Отправка формы
function submitConsult(e) {
  e.preventDefault();

  var name    = document.getElementById('cName').value.trim();
  var phone   = document.getElementById('cPhone').value.trim();
  var consent = document.getElementById('cConsent').checked;
  var errEl   = document.getElementById('consultError');

  if (!name) {
    errEl.textContent = 'Пожалуйста, введите ваше имя';
    document.getElementById('cName').focus();
    return;
  }

  if (!phone || phone.replace(/\D/g,'').length < 10) {
    errEl.textContent = 'Введите корректный номер телефона';
    document.getElementById('cPhone').focus();
    return;
  }

  if (!consent) {
    errEl.textContent = 'Необходимо согласие на обработку данных';
    return;
  }

  errEl.textContent = '';

  // Здесь будет реальная отправка на сервер (fetch/ajax)

  // Сброс формы
  document.getElementById('consultForm').reset();

  // Закрыть форму, открыть успех
  closePopup('popupForm');
  openPopup('popupSuccess');
}