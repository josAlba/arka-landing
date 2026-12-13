// Se ejecuta en el head para aplicar la preferencia antes del primer pintado.
(() => {
  const key = 'arka:theme';
  const system = matchMedia('(prefers-color-scheme: dark)');
  const root = document.documentElement;
  let preference;
  let button;
  let choices = [];
  let previews = [];

  function apply(value) {
    preference = value === 'dark' || value === 'light' ? value : null;
    const theme = preference || (system.matches ? 'dark' : 'light');
    root.dataset.theme = theme;
    document.querySelectorAll('meta[name="theme-color"]').forEach(meta => {
      meta.media = meta.content === (theme === 'dark' ? '#0a0d12' : '#f5f6f8') ? 'all' : 'not all';
    });
    for (const choice of choices) {
      choice.setAttribute('aria-pressed', String(choice.dataset.themeChoice === theme));
    }
    for (const { link, img, light } of previews) {
      const src = theme === 'dark' ? link.dataset.darkSrc : light;
      if (img.getAttribute('src') !== src) img.src = link.href = src;
    }
    if (button) {
      const en = root.lang.toLowerCase().startsWith('en');
      button.title = theme === 'dark'
        ? (en ? 'Switch to light theme' : 'Cambiar a tema claro')
        : (en ? 'Switch to dark theme' : 'Cambiar a tema oscuro');
      button.setAttribute('aria-label', button.title);
    }
  }

  let saved;
  try { saved = localStorage.getItem(key); } catch {}
  apply(saved);
  system.addEventListener('change', () => apply(preference));
  window.addEventListener('storage', event => {
    if (event.key === key || event.key === null) apply(event.newValue);
  });
  document.addEventListener('DOMContentLoaded', () => {
    button = document.querySelector('[data-theme-switch]');
    if (!button) return;
    const picker = document.querySelector('[data-theme-picker]');
    if (picker) {
      choices = picker.querySelectorAll('[data-theme-choice]');
      previews = [...document.querySelectorAll('[data-dark-src]')].map(link => ({
        link, img: link.querySelector('img'), light: link.getAttribute('href'),
      }));
      for (const choice of choices) {
        choice.addEventListener('click', () => save(choice.dataset.themeChoice));
      }
      const gallery = picker.closest('section');
      const position = () => {
        picker.hidden = gallery.getBoundingClientRect().top > innerHeight * .65;
      };
      addEventListener('scroll', position, { passive: true });
      addEventListener('resize', position);
      position();
    }
    apply(preference);
    button.hidden = false;
    button.addEventListener('click', () => save(root.dataset.theme === 'dark' ? 'light' : 'dark'));
    function save(value) {
      apply(value);
      try { localStorage.setItem(key, preference); } catch {}
    }
  });
})();
