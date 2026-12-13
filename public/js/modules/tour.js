// La misma ventana pasa del grafo al primer plano de cada capítulo.
const clamp = value => Math.max(0, Math.min(1, value));
function smooth(value) {
  const t = clamp(value);
  return t * t * (3 - 2 * t);
}

export function init(root) {
  const stage = root.querySelector('[data-tour-stage]');
  const screen = root.querySelector('.tour__screen');
  const heading = root.querySelector('h2');
  const intro = root.querySelector('.tour__layer');
  const steps = [...root.querySelectorAll('[data-tour-step]')];
  const layers = [...root.querySelectorAll('[data-tour-layer]')];
  const tabs = [...root.querySelectorAll('[data-tour-tab]')];
  if (!stage || !screen || !heading || !intro || !steps.length || steps.length !== layers.length || steps.length !== tabs.length) return;

  const camera = matchMedia('(min-width: 900px) and (min-height: 540px) and (prefers-reduced-motion: no-preference)');
  const zooms = layers.map(layer => {
    const [x, y, zoom] = layer.dataset.focus.split(' ').map(Number);
    layer.style.setProperty('--fx', x + '%');
    layer.style.setProperty('--fy', y + '%');
    return zoom;
  });

  let active = -2;
  function update() {
    pending = false;
    if (!camera.matches) return;
    const frame = stage.getBoundingClientRect();
    const center = frame.top + frame.height / 2;
    const rects = steps.map(step => step.getBoundingClientRect());
    const enter = smooth((innerHeight - frame.top) / frame.height);
    const slide = smooth((frame.bottom - heading.getBoundingClientRect().top) / (frame.height * .45));
    let i = -1;
    while (i + 1 < rects.length && rects[i + 1].top <= center) i++;
    const width = screen.offsetWidth;
    const target = Math.min(innerWidth * .59, width);
    heading.style.setProperty('--heading-opacity', smooth((slide - .62) / .38));
    screen.style.setProperty('--angle', (1 - enter) * 28 + 'deg');
    screen.style.setProperty('--shift', -21 * slide + 'vw');
    screen.style.setProperty('--size', .84 + .16 * enter + slide * (target / width - 1));

    if (active !== i) {
      active = i;
      intro.classList.toggle('is-active', i < 0);
      layers.forEach((layer, j) => {
        layer.classList.toggle('is-active', i === j);
        if (i === j) tabs[j].setAttribute('aria-current', 'step');
        else tabs[j].removeAttribute('aria-current');
      });
    }
    if (i < 0) return;
    const progress = (center - rects[i].top) / rects[i].height;
    layers[i].style.setProperty('--zoom', 1 + (zooms[i] - 1) * smooth(progress / .75));
  }

  let pending = false;
  function schedule() {
    if (pending) return;
    pending = true;
    requestAnimationFrame(update);
  }
  let visible = false;
  function sync() {
    root.classList.toggle('is-enhanced', camera.matches);
    if (camera.matches && visible) addEventListener('scroll', schedule, { passive: true });
    else removeEventListener('scroll', schedule);
    update();
  }
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  }, { rootMargin: '30% 0px' }).observe(root);
  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => steps[i].scrollIntoView({ block: 'center' }));
  });
  camera.addEventListener('change', sync);
  addEventListener('resize', schedule);
  sync();
}
