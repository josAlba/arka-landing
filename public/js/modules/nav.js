// Barra superior: fondo al hacer scroll, menú móvil y sección activa.
import { t } from './i18n.js';

export function init(root) {
  const toggle = root.querySelector('.nav__toggle');
  const menu = root.querySelector('.nav__menu');
  if (!toggle || !menu) return;

  const onScroll = () => root.classList.toggle('is-scrolled', window.scrollY > 8);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  const setOpen = (open) => {
    root.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? t.closeMenu : t.openMenu);
  };
  toggle.addEventListener('click', () => {
    const open = !root.classList.contains('is-open');
    setOpen(open);
    if (open) menu.querySelector('a')?.focus();
  });
  menu.addEventListener('click', (e) => { if (e.target.closest('a')) setOpen(false); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && root.classList.contains('is-open')) {
      setOpen(false);
      toggle.focus();
    }
  });
  // Al pasar a escritorio, el menú móvil deja de tener sentido.
  const desktop = window.matchMedia('(min-width: 900px)');
  desktop.addEventListener('change', (e) => { if (e.matches) setOpen(false); });

  // Submenú «Más» (escritorio): se abre con el botón y se cierra al elegir,
  // con Escape o al pulsar fuera. En móvil sus enlaces van dentro de la lista.
  const more = root.querySelector('.nav__more');
  const moreBtn = more?.querySelector('.nav__more-btn');
  const setMore = (open) => {
    if (!more || !moreBtn) return;
    more.classList.toggle('is-open', open);
    moreBtn.setAttribute('aria-expanded', String(open));
  };
  if (more && moreBtn) {
    moreBtn.addEventListener('click', () => setMore(!more.classList.contains('is-open')));
    more.addEventListener('click', (e) => { if (e.target.closest('a')) setMore(false); });
    document.addEventListener('click', (e) => { if (!more.contains(e.target)) setMore(false); });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && more.classList.contains('is-open')) {
        setMore(false);
        moreBtn.focus();
      }
    });
    more.addEventListener('focusout', (e) => { if (!more.contains(e.relatedTarget)) setMore(false); });
    desktop.addEventListener('change', () => setMore(false));
  }

  root.classList.add('is-ready');

  // Marca el enlace de la sección visible
  const links = new Map([...menu.querySelectorAll('a[href^="#"]')].map((a) => [a.hash.slice(1), a]));
  const io = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      const link = links.get(entry.target.id);
      if (link && entry.isIntersecting) {
        links.forEach((l) => l.removeAttribute('aria-current'));
        link.setAttribute('aria-current', 'true');
        // Si la sección está dentro de «Más», el botón también se marca.
        moreBtn?.classList.toggle('is-current', Boolean(more?.contains(link)));
      }
    }
  }, { rootMargin: '-45% 0px -50% 0px' });
  links.forEach((_, id) => { const el = document.getElementById(id); if (el) io.observe(el); });
}
