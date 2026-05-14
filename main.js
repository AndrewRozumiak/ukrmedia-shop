/* ============================================================
   main.js — Лабораторна робота №03
   Варіант 5: Веб-каталог товарів
   ============================================================ */

const catalogContainer = document.getElementById('catalog-container');
const btnGrid = document.getElementById('btn-grid');
const btnList = document.getElementById('btn-list');
const cartCount = document.querySelector('.cart-count');

let count = 0;

// ----- Перемикач вигляду (сітка / список) -----
btnGrid.addEventListener('click', () => {
  catalogContainer.classList.remove('list-view');
  btnGrid.classList.add('active');
  btnGrid.setAttribute('aria-pressed', 'true');
  btnList.classList.remove('active');
  btnList.setAttribute('aria-pressed', 'false');
});

btnList.addEventListener('click', () => {
  catalogContainer.classList.add('list-view');
  btnList.classList.add('active');
  btnList.setAttribute('aria-pressed', 'true');
  btnGrid.classList.remove('active');
  btnGrid.setAttribute('aria-pressed', 'false');
});

// ----- Кнопки "До кошика" -----
document.querySelectorAll('.add-to-cart').forEach(btn => {
  btn.addEventListener('click', () => {
    count++;
    cartCount.textContent = count;

    // Коротка анімація кнопки
    btn.textContent = '✓ Додано';
    btn.style.background = '#10b981';
    setTimeout(() => {
      btn.textContent = 'До кошика';
      btn.style.background = '';
    }, 1200);
  });
});
