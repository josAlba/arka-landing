// Rendimiento (#rendimiento): cambia de repositorio en la tabla de benchmarks y
// dibuja barras Arka frente a git. Los datos salen del README de Arka Git
// (arka-bench, mediana de 5 ejecuciones). Sin JS queda la tabla de rust-lang/rust.

import { lang, locale } from '/js/modules/i18n.js';

// Por fila de la tabla (mismo orden que el HTML): [Arka, git] en milisegundos.
const DATA = {
  git: {
    name: 'git/git', commits: 86643, files: 4879,
    rows: [[38, 47], [98, 102], [11, 10], [60, 62], [30, 29]],
  },
  rust: {
    name: 'rust-lang/rust', commits: 357090, files: 65339,
    rows: [[121, 216], [340, 345], [110, 112], [373, 383], [10, 9]],
  },
  linux: {
    name: 'torvalds/linux', commits: 1510470, files: 97402,
    rows: [[362, 487], [1700, 1700], [149, 143], [28, 41], [33, 31]],
  },
};

const saving = new Intl.NumberFormat(locale, { style: 'percent' });
const nf = new Intl.NumberFormat(locale, { maximumFractionDigits: 1 });
const FILES = lang === 'en' ? 'files' : 'archivos';
const describe = (set) => `${set.name} · ${nf.format(set.commits)} commits · ${nf.format(set.files)} ${FILES}`;
const fmt = (ms) => (ms >= 1000 ? `${nf.format(ms / 1000)} s` : `${nf.format(ms)} ms`);

export function init(root) {
  const buttons = [...root.querySelectorAll('[data-perf-repo]')];
  const rows = [...root.querySelectorAll('[data-perf-row]')];
  const label = root.querySelector('[data-perf-label]');
  const table = root.querySelector('[data-perf-table]');
  if (!buttons.length || !rows.length || !table) return;

  // Barras decorativas: el dato está en el texto de la celda.
  for (const row of rows) {
    for (const cell of row.querySelectorAll('[data-perf-cell]')) {
      const bar = document.createElement('span');
      bar.className = 'perf__bar';
      bar.setAttribute('aria-hidden', 'true');
      cell.append(bar);
    }
  }

  function render(key) {
    const set = DATA[key];
    if (!set) return;
    const [arka, git] = set.rows[0];
    root.querySelector('[data-perf-saving]').textContent = saving.format(1 - arka / git);
    root.querySelector('[data-perf-name]').textContent = set.name;
    rows.forEach((row, i) => {
      const pair = set.rows[i];
      if (!pair) return;
      const max = Math.max(...pair);
      row.querySelectorAll('[data-perf-cell]').forEach((cell, j) => {
        cell.querySelector('[data-perf-value]').textContent = fmt(pair[j]);
        cell.querySelector('.perf__bar').style.setProperty('--w', (pair[j] / max).toFixed(3));
      });
    });
    if (label) label.textContent = describe(set);
    buttons.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.perfRepo === key)));
  }

  const glow = document.createElement('span');
  glow.className = 'perf__glow';
  glow.setAttribute('aria-hidden', 'true');
  root.querySelector('.perf__panel').prepend(glow);

  const motion = matchMedia('(prefers-reduced-motion: no-preference)');
  function charge() {
    root.classList.remove('is-pending');
    if (!motion.matches) return;
    if (!root.classList.contains('is-charged')) {
      root.classList.add('is-charged');
      return;
    }
    // Reinicia también las barras cuyo valor no cambia entre repositorios.
    for (const animation of root.getAnimations({ subtree: true })) {
      if (animation.animationName?.startsWith('perf-')) {
        animation.currentTime = 0;
        animation.play();
      }
    }
  }

  buttons.forEach(button => button.addEventListener('click', () => {
    render(button.dataset.perfRepo);
    charge();
  }));
  root.classList.add('is-enhanced');
  render(buttons.find((b) => b.getAttribute('aria-pressed') === 'true')?.dataset.perfRepo || 'rust');

  if (!('IntersectionObserver' in window)) return charge();
  root.classList.add('is-pending');
  const io = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting || entry.intersectionRatio < 0.35) return;
    io.disconnect();
    if (!root.classList.contains('is-charged')) charge();
  }, { threshold: 0.35 });
  io.observe(table);
}
