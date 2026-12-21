// Festival Melodías al Aire — scripts compartidos (rediseño 2026)
// En la versión original, java.js llamaba a crearLuces(), una función que no existía.
// Ese error frenaba el resto del script. Acá cada función existe y se llama una sola vez.
{
  const root = document.documentElement;

  // Menú para celular
  const btn = document.querySelector('.menu-btn');
  const nav = document.getElementById('nav');
  if (btn && nav) {
    btn.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      btn.setAttribute('aria-expanded', open);
    });
    nav.addEventListener('click', e => {
      if (e.target.closest('a')) { nav.classList.remove('open'); btn.setAttribute('aria-expanded', 'false'); }
    });
  }

  // Aparición suave de las secciones
  const items = document.querySelectorAll('.reveal');
  const showAll = () => items.forEach(el => el.classList.add('seen'));
  if ('IntersectionObserver' in window) {
    const revealer = new IntersectionObserver(entries => {
      entries.forEach(en => {
        if (en.isIntersecting) { en.target.classList.add('seen'); revealer.unobserve(en.target); }
      });
    }, { threshold: 0.12 });
    items.forEach(el => revealer.observe(el));
  } else {
    showAll();
  }
  // Por si algo falla, nada queda oculto
  setTimeout(showAll, 2500);
  // Cantidad de productos en el carrito, visible en el menú de todas las páginas
  const badges = document.querySelectorAll('.cart-count');
  const updateBadge = () => {
    let n = 0;
    try { n = (JSON.parse(localStorage.getItem('melodias-cart') || '{}').cart || []).reduce((s, l) => s + l.qty, 0); } catch (e) {}
    badges.forEach(b => { b.textContent = n; b.hidden = n === 0; });
  };
  updateBadge();
  window.addEventListener('cart-change', updateBadge);
  window.addEventListener('storage', updateBadge);
  root.classList.add('ready');
}
