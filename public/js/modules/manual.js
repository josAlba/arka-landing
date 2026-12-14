// Manuales de los tres productos (/backup/manual/, /git/manual/, /db/manual/ y
// sus parejas en /en/): marca en el índice la sección que estás leyendo y filtra
// el índice al escribir. Sin JS, el índice es una lista de enlaces normal.

document.documentElement.classList.replace('no-js', 'js');

function initToc(root) {
  const links = [...root.querySelectorAll('.manual__toc a[href^="#"]')];
  const targets = links
    .map((a) => document.getElementById(decodeURIComponent(a.hash.slice(1))))
    .filter(Boolean);
  if (!targets.length || !('IntersectionObserver' in window)) return;

  const visible = new Set();
  const mark = () => {
    // La primera sección visible (en orden de documento) es la activa.
    const current = targets.find((t) => visible.has(t));
    if (!current) return;
    links.forEach((a) => {
      if (a.hash === `#${current.id}`) a.setAttribute('aria-current', 'location');
      else a.removeAttribute('aria-current');
    });
  };
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => (e.isIntersecting ? visible.add(e.target) : visible.delete(e.target)));
    mark();
  }, { rootMargin: '-15% 0px -70% 0px' });
  targets.forEach((t) => io.observe(t));

  // En móvil el índice es un <details>: se cierra al elegir un apartado.
  // En móvil empieza plegado para que el texto quede a la vista; en escritorio
  // (donde no hay resumen que pulsar) siempre está abierto.
  const details = root.querySelector('details.manual__toc');
  const wide = matchMedia('(min-width: 1000px)');
  if (details) {
    details.open = wide.matches;
    wide.addEventListener('change', (e) => { details.open = e.matches; });
  }
  links.forEach((a) => a.addEventListener('click', () => {
    if (details && !wide.matches) details.open = false;
  }));
}

function initFilter(root) {
  const input = root.querySelector('[data-manual-filter]');
  const empty = root.querySelector('[data-manual-empty]');
  if (!input) return;
  input.hidden = false;
  const items = [...root.querySelectorAll('.manual__toc li')];
  const norm = (s) => s.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase();

  input.addEventListener('input', () => {
    const q = norm(input.value.trim());
    let shown = 0;
    // Un apartado se ve si coincide él o alguno de sus hijos.
    for (const li of [...items].reverse()) {
      const own = norm(li.querySelector(':scope > a')?.textContent || '');
      const childVisible = [...li.querySelectorAll(':scope > ol > li')].some((c) => !c.hidden);
      li.hidden = Boolean(q) && !own.includes(q) && !childVisible;
      if (!li.hidden) shown++;
    }
    if (empty) empty.hidden = shown > 0;
  });
}

const root = document.querySelector('[data-module="manual"]');
if (root) {
  for (const fn of [initToc, initFilter]) {
    try {
      fn(root);
    } catch (err) {
      console.error('[arka] fallo en el manual', err);
    }
  }
}
