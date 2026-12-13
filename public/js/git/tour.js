// Recorrido por la app (#recorrido): una ventana fija cambia de vista y acerca
// la cámara a la zona que explica cada capítulo mientras haces scroll.
// Sin JS (o por debajo de 900 px) cada capítulo enseña su propia captura.

const DESKTOP = '(min-width: 900px)';
const REDUCE = '(prefers-reduced-motion: reduce)';

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
// Curva suave entre dos puntos del capítulo: la cámara arranca y frena despacio.
const smooth = (a, b, v) => {
  const t = clamp((v - a) / (b - a));
  return t * t * (3 - 2 * t);
};

export function init(root) {
  const steps = [...root.querySelectorAll('[data-tour-step]')];
  const layers = [...root.querySelectorAll('[data-tour-layer]')];
  const tabs = [...root.querySelectorAll('[data-tour-tab]')];
  const stage = root.querySelector('[data-tour-stage]');
  if (!stage || !steps.length || steps.length !== layers.length) return;

  const desktop = matchMedia(DESKTOP);
  const reduce = matchMedia(REDUCE);

  // Punto de interés de cada vista: "x y zoom" en % de la captura.
  for (const layer of layers) {
    const [fx = 50, fy = 50, z = 1] = (layer.dataset.focus || '').split(/\s+/).map(Number);
    layer.style.setProperty('--fx', `${fx}%`);
    layer.style.setProperty('--fy', `${fy}%`);
    layer.style.setProperty('--z', String(z));
    layer.dataset.side = fx > 58 ? 'left' : 'right';
  }

  root.classList.add('is-enhanced');

  let active = -1;
  function setActive(i) {
    if (i === active) return;
    active = i;
    layers.forEach((l, j) => {
      l.classList.toggle('is-active', j === i);
      l.classList.toggle('is-past', j < i);
      if (j !== i) l.classList.remove('is-focused');
    });
    steps.forEach((s, j) => {
      s.classList.toggle('is-active', j === i);
      s.classList.toggle('is-done', j < i);
    });
    tabs.forEach((t, j) => {
      if (j === i) t.setAttribute('aria-current', 'step');
      else t.removeAttribute('aria-current');
    });
    // El color del carril sigue al tema (tokens light-dark), por eso va por atributo.
    stage.dataset.lane = steps[i].dataset.lane ?? '0';
  }

  let ticking = false;
  function update() {
    ticking = false;
    if (!desktop.matches) return;
    const line = innerHeight * 0.5;
    let idx = 0;
    let p = 0;
    for (let i = 0; i < steps.length; i++) {
      const r = steps[i].getBoundingClientRect();
      if (r.top <= line) {
        idx = i;
        p = (line - r.top) / r.height;
      }
    }
    p = clamp(p);
    setActive(idx);

    const layer = layers[idx];
    const t = reduce.matches ? 0 : smooth(0.12, 0.6, p);
    layer.style.setProperty('--t', t.toFixed(4));
    layer.classList.toggle('is-focused', p > 0.34);

    const first = steps[0].getBoundingClientRect();
    const last = steps[steps.length - 1].getBoundingClientRect();
    const total = (line - first.top) / (last.bottom - first.top);
    root.style.setProperty('--tour-p', clamp(total).toFixed(4));
  }

  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(update);
  };

  // Solo escucha el scroll mientras el recorrido está cerca de la pantalla.
  let listening = false;
  const io = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting && !listening) {
      addEventListener('scroll', onScroll, { passive: true });
      listening = true;
      update();
    } else if (!entry.isIntersecting && listening) {
      removeEventListener('scroll', onScroll);
      listening = false;
    }
  }, { rootMargin: '25% 0px' });
  io.observe(root);

  addEventListener('resize', onScroll, { passive: true });
  desktop.addEventListener('change', onScroll);
  reduce.addEventListener('change', onScroll);

  // Las pestañas de la ventana llevan al capítulo de esa vista.
  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => {
      steps[i]?.scrollIntoView({ behavior: reduce.matches ? 'auto' : 'smooth', block: 'start' });
    });
  });

  setActive(0);
  update();
}
