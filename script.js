'use strict';
document.querySelectorAll('.mobile-menu nav a').forEach(link => link.addEventListener('click', () => { link.closest('details').open = false; }));
document.addEventListener('keydown', event => { if(event.key === 'Escape') document.querySelectorAll('.mobile-menu[open]').forEach(menu => { menu.open = false; menu.querySelector('summary').focus(); }); });
function openPriceGroup(hash) {
  const group = document.getElementById(hash.slice(1));
  if (group?.matches('details.price-group')) group.open = true;
}
document.querySelectorAll('[data-price-jump]').forEach(link => {
  link.addEventListener('click', () => openPriceGroup(link.hash));
});
window.addEventListener('hashchange', () => openPriceGroup(window.location.hash));
openPriceGroup(window.location.hash);
