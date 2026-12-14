// Recorrido por capítulos (Arka Git y Arka Backup): la cámara y los controles
// comparten una posición de scroll por capítulo.
const clamp = value => Math.max(0, Math.min(1, value));
const ease = t => t * t * (3 - 2 * t);

export function init(root) {
  const tabs = [...root.querySelectorAll('[data-tour-tab]')];
  const steps = [...root.querySelectorAll('[data-tour-step]')];
  const frame = root.querySelector('.tour__frame');
  const next = root.querySelector('[data-tour-next]');
  if (!frame || !next || !steps.length || tabs.length !== steps.length) return;

  const motion = matchMedia('(prefers-reduced-motion: no-preference)');
  const zooms = steps.map(step => {
    const [x, y, zoom] = step.dataset.focus.split(' ').map(Number);
    step.style.setProperty('--origin', x + '% ' + y + '%');
    return zoom;
  });
  const last = steps.length - 1;
  let current = -1;
  let distance = 0;
  let top = 0;
  let pending = false;

  function show(index) {
    if (index === current) return;
    current = index;
    steps.forEach((step, i) => {
      step.inert = i !== index;
      step.hidden = !distance && i !== index;
      if (i === index) tabs[i].setAttribute('aria-current', 'step');
      else tabs[i].removeAttribute('aria-current');
    });
    next.children[0].hidden = index === last;
    next.children[1].hidden = index !== last;
  }

  function update() {
    pending = false;
    if (!distance) return;
    const offset = top - root.getBoundingClientRect().top;
    const position = Math.min(last, Math.max(0, offset / distance));
    show(Math.round(position));
    const enter = ease(clamp(-offset / (distance * 1.4)));
    frame.style.setProperty('--intro', enter);
    const progress = ease(clamp(position - current + .5));
    steps[current].style.setProperty('--zoom', 1 + (zooms[current] - 1) * progress * (1 - enter));
  }

  function schedule() {
    if (!pending) {
      pending = true;
      requestAnimationFrame(update);
    }
  }

  function layout() {
    const nav = parseFloat(getComputedStyle(root).getPropertyValue('--nav-h'));
    const available = innerHeight - nav;
    const height = frame.offsetHeight;
    // Unos 240 px por cambio en una pantalla de 800 px, sin pausas entre vistas.
    distance = motion.matches && height <= available - 16
      ? Math.round(Math.min(300, Math.max(170, available * .32))) : 0;
    top = nav + Math.round((available - height) / 2);
    root.style.setProperty('--tour-top', top + 'px');
    root.style.setProperty('--travel', distance * last + 'px');
    root.classList.toggle('has-camera', !!distance);
    steps.forEach((step, i) => { step.hidden = !distance && i !== current; });
    if (distance) {
      addEventListener('scroll', schedule, { passive: true });
      update();
    } else {
      removeEventListener('scroll', schedule);
    }
  }

  function go(index) {
    const target = (index + steps.length) % steps.length;
    if (!distance) return show(target);
    const start = scrollY + root.getBoundingClientRect().top - top;
    window.scrollTo({ top: start + target * distance, behavior: 'smooth' });
  }

  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => go(i));
    tab.addEventListener('keydown', event => {
      const delta = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[event.key];
      if (!delta) return;
      event.preventDefault();
      go(i + delta);
      tabs[(i + delta + steps.length) % steps.length].focus({ preventScroll: true });
    });
  });
  next.addEventListener('click', () => go(current + 1));
  show(0);
  root.querySelector('.tour__steps').setAttribute('aria-live', 'polite');
  root.querySelector('.tour__actions').hidden = false;
  root.classList.add('is-ready');
  layout();
  new ResizeObserver(layout).observe(frame);
  motion.addEventListener('change', layout);
  addEventListener('resize', layout);
}
