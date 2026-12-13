// Se ejecuta en el head para aplicar la preferencia antes del primer pintado.
(() => {
  const key = 'arka:theme';
  const system = matchMedia('(prefers-color-scheme: dark)');
  const root = document.documentElement;
  let preference;
  let button;

  function apply(value) {
    preference = value === 'dark' || value === 'light' ? value : null;
    const theme = preference || (system.matches ? 'dark' : 'light');
    root.dataset.theme = theme;
    document.querySelectorAll('meta[name="theme-color"]').forEach(meta => {
      meta.media = meta.content === (theme === 'dark' ? '#0a0d12' : '#f5f6f8') ? 'all' : 'not all';
    });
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
    apply(preference);
    button.hidden = false;
    button.addEventListener('click', () => {
      apply(root.dataset.theme === 'dark' ? 'light' : 'dark');
      try { localStorage.setItem(key, preference); } catch {}
    });
  });
})();
