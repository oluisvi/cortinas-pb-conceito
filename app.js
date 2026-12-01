const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
menuButton?.addEventListener('click', () => {
  const open = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!open));
  menuButton.setAttribute('aria-label', open ? 'Abrir menu' : 'Fechar menu');
  nav?.classList.toggle('open', !open);
});
nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuButton?.setAttribute('aria-expanded', 'false');
  menuButton?.setAttribute('aria-label', 'Abrir menu');
}));

const range = document.querySelector('#light-range');
const overlay = document.querySelector('#light-overlay');
function updateLight() {
  if (!range || !overlay) return;
  const value = Number(range.value);
  const shade = Math.round(value * 0.55);
  overlay.style.background = `linear-gradient(90deg, rgba(12,25,19,${shade / 100}) 0%, rgba(12,25,19,${shade / 180}) 100%)`;
  range.setAttribute('aria-valuetext', value < 35 ? 'Mais luz' : value < 68 ? 'Luz filtrada' : 'Mais privacidade');
}
range?.addEventListener('input', updateLight);
updateLight();
