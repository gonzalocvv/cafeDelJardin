// Interacciones generales (vanilla): WhatsApp, nav, menú móvil, reveals, año.
// La animación de la timeline vive en su propio componente (usa GSAP + Lenis).

const WA = '59891476004'; // Café del Jardín

function init() {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));

  // año dinámico
  const yr = $('#yr');
  if (yr) yr.textContent = String(new Date().getFullYear());

  // botones WhatsApp
  $$('[data-wa]').forEach((el) => {
    el.style.cursor = 'pointer';
    el.addEventListener('click', (e) => {
      e.preventDefault();
      const m = el.getAttribute('data-wamsg') || '¡Hola Café del Jardín!';
      window.open('https://wa.me/' + WA + '?text=' + encodeURIComponent(m), '_blank', 'noopener');
    });
  });

  // nav: solidificar al scrollear
  const nav = $('#nav');
  const onScroll = () => { if (nav) nav.classList.toggle('solid', window.scrollY > 40); };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  // menú móvil
  const mm = $('#mmenu');
  if ($('#burger')) $('#burger').addEventListener('click', () => mm && mm.classList.add('open'));
  if ($('#mclose')) $('#mclose').addEventListener('click', () => mm && mm.classList.remove('open'));
  $$('#mmenu a').forEach((a) => a.addEventListener('click', () => mm && mm.classList.remove('open')));

  // reveals (transform + opacity, escalonado)
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
  $$('.reveal').forEach((el, i) => { el.style.transitionDelay = (i % 3) * 70 + 'ms'; io.observe(el); });
}

if (document.readyState !== 'loading') init();
else document.addEventListener('DOMContentLoaded', init);
