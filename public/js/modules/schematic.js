// Esquema vivo: dibuja las líneas entre nodos según su posición real y simula una copia
// en curso (extraer → comprimir → verificar → guardar → entregar a la nube), como en Arka.
// Con prefers-reduced-motion las líneas quedan fijas y sin partículas (igual que la app).
import { t } from './i18n.js';

const SVG_NS = 'http://www.w3.org/2000/svg';

// Conexiones en escritorio (tres columnas)
const WIRES_WIDE = [
  { id: 'shop', from: 'shop', to: 'mac', state: 'copy' },
  { id: 'www', from: 'www', to: 'mac', state: 'ok' },
  { id: 'api', from: 'api', to: 'mac', state: 'ok' },
  { id: 'crm', from: 'crm', to: 'mac', state: 'err' },
  { id: 'media', from: 'media', to: 'mac', state: 'warn' },
  { id: 'usb', from: 'mac', to: 'usb', state: 'pending' },
  { id: 'nas', from: 'mac', to: 'nas', state: 'off' },
  { id: 'r2', from: 'mac', to: 'r2', state: 'ok' },
];

// Conexiones en móvil (columna): un tronco de los orígenes al equipo y otro a los destinos
const WIRES_TALL = [
  { id: 'shop', from: '@src', to: 'mac', state: 'copy' },
  { id: 'r2', from: 'mac', to: '@dst', state: 'ok' },
];

const PHASES = [
  [55, t.phaseExtract],
  [75, t.phaseCompress],
  [90, t.phaseVerify],
  [101, t.phaseSave],
];

const COPY_MS = 14000;
const DELIVER_MS = 4200;
const REST_MS = 1800;

export function init(root) {
  const canvas = root.querySelector('[data-sch-canvas]');
  const svg = root.querySelector('[data-sch-wires]');
  const label = root.querySelector('[data-sch-label]');
  if (!canvas || !svg) return;

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const $ = (sel) => root.querySelector(sel);
  const ui = {
    shop: $('[data-node="shop"]'),
    r2: $('[data-node="r2"]'),
    phase: $('[data-sch-phase]'),
    pct: $('[data-sch-pct]'),
    speed: $('[data-sch-speed]'),
    bar: $('[data-sch-bar]'),
    dockBar: $('[data-sch-dockbar]'),
    dockPct: $('[data-sch-dockpct]'),
    dockPhase: $('[data-sch-dockphase]'),
    r2Status: $('[data-sch-r2]'),
    versions: $('[data-sch-versions]'),
    ringArka: $('.sch-mac__ring .arka'),
  };

  let wires = new Map(); // id → { path, glow, len, def, particles: [] }
  let tall = false;

  // ── Geometría ──────────────────────────────────────────────
  const anchorRect = (key) => {
    const el = key.startsWith('@')
      ? root.querySelector(`[data-anchor="${key.slice(1)}"]`)
      : root.querySelector(`[data-node="${key}"]`);
    return el?.getBoundingClientRect();
  };

  function curve(a, b, vertical) {
    if (vertical) {
      const dy = Math.max(24, (b.y - a.y) * 0.5);
      return `M${a.x},${a.y} C${a.x},${a.y + dy} ${b.x},${b.y - dy} ${b.x},${b.y}`;
    }
    const dx = Math.max(30, (b.x - a.x) * 0.5);
    return `M${a.x},${a.y} C${a.x + dx},${a.y} ${b.x - dx},${b.y} ${b.x},${b.y}`;
  }

  function el(name, attrs = {}) {
    const node = document.createElementNS(SVG_NS, name);
    for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, v);
    return node;
  }

  function badge(state, point) {
    const g = el('g', { class: `wire-badge wire-badge--${state}`, transform: `translate(${point.x},${point.y})` });
    g.append(el('circle', { r: 7.5 }));
    g.append(el('path', { d: state === 'err' ? 'M-2.6,-2.6 L2.6,2.6 M2.6,-2.6 L-2.6,2.6' : 'M0,-3.4 L0,0.8 M0,3.2 L0,3.3' }));
    return g;
  }

  function layout() {
    tall = getComputedStyle(canvas).display !== 'grid';
    const base = canvas.getBoundingClientRect();
    svg.setAttribute('viewBox', `0 0 ${base.width} ${base.height}`);
    svg.replaceChildren();
    const old = wires;
    wires = new Map();

    const defs = tall ? WIRES_TALL : WIRES_WIDE;
    const intoMac = defs.filter((w) => w.to === 'mac');
    const layers = { glow: el('g'), lines: el('g'), badges: el('g'), particles: el('g') };
    Object.values(layers).forEach((g) => svg.append(g));

    for (const def of defs) {
      const ra = anchorRect(def.from);
      const rb = anchorRect(def.to);
      if (!ra || !rb) continue;
      let a; let b;
      if (tall) {
        a = { x: ra.left + ra.width / 2 - base.left, y: ra.bottom - base.top };
        b = { x: rb.left + rb.width / 2 - base.left, y: rb.top - base.top };
      } else {
        const spread = def.to === 'mac' ? (intoMac.indexOf(def) - (intoMac.length - 1) / 2) * 12 : 0;
        a = { x: ra.right - base.left, y: ra.top + ra.height / 2 - base.top };
        b = { x: rb.left - base.left, y: rb.top + rb.height / 2 - base.top + spread };
      }
      const d = curve(a, b, tall);
      const glow = el('path', { d, class: 'wire' });
      const path = el('path', { d, class: 'wire' });
      layers.glow.append(glow);
      layers.lines.append(path);
      const len = path.getTotalLength();

      if (def.state === 'err' || def.state === 'warn') {
        layers.badges.append(badge(def.state, path.getPointAtLength(len * 0.62)));
      }

      const wire = { def, path, glow, len, particles: [], layer: layers.particles, state: null };
      wires.set(def.id, wire);
      setWireState(wire, old.get(def.id)?.state ?? def.state);
    }
    placeLabel();
  }

  // ── Estado de cada línea ───────────────────────────────────
  function setWireState(wire, state) {
    wire.state = state;
    const cls = { copy: 'wire--copy', deliver: 'wire--ok', ok: 'wire--ok', err: 'wire--err', warn: 'wire--warn', pending: 'wire--pending', off: 'wire--off' }[state];
    wire.path.setAttribute('class', `wire ${cls}`);
    wire.glow.setAttribute('class', state === 'copy' ? 'wire wire--glow' : state === 'deliver' ? 'wire wire--glow-ok' : 'wire');
    wire.glow.style.display = state === 'copy' || state === 'deliver' ? '' : 'none';

    wire.particles.forEach((p) => p.remove());
    wire.particles = [];
    if ((state === 'copy' || state === 'deliver') && !reduced.matches) {
      const n = Math.max(3, Math.round(wire.len / 70));
      for (let i = 0; i < n; i += 1) {
        const c = el('circle', { r: state === 'copy' ? 2.6 : 2.2, class: state === 'copy' ? 'particle' : 'particle particle--ok' });
        c.dataset.offset = String(i / n);
        wire.layer.append(c);
        wire.particles.push(c);
      }
    }
  }

  function placeLabel() {
    const w = wires.get('shop');
    if (!label || !w || tall || w.state !== 'copy') { label?.classList.remove('is-on'); return; }
    const p = w.path.getPointAtLength(w.len * 0.55);
    label.style.left = `${p.x}px`;
    label.style.top = `${p.y}px`;
    label.classList.add('is-on');
  }

  // ── Simulación ─────────────────────────────────────────────
  let mode = 'copy';
  let modeStart = performance.now() - COPY_MS * 0.39; // empieza en 39 %, como la captura
  let speed = 56;
  let versions = 40;
  let lastText = 0;

  function phaseName(pct) { return PHASES.find(([max]) => pct < max)[1]; }

  function renderCopy(pct, now) {
    const shown = Math.min(99, Math.floor(pct));
    if (now - lastText > 450) {
      speed = Math.max(28, Math.min(72, speed + (Math.random() - 0.5) * 10));
      lastText = now;
    }
    const phase = phaseName(pct);
    ui.phase.textContent = phase;
    ui.pct.textContent = `${shown} %`;
    ui.speed.textContent = `${Math.round(speed)} MB/s`;
    ui.bar.style.width = `${pct}%`;
    ui.dockBar.style.width = `${pct}%`;
    ui.dockPct.textContent = `${shown} %`;
    ui.dockPhase.textContent = phase;
    if (label) label.textContent = `${shown} % · ${Math.round(speed)} MB/s`;
  }

  function enter(next, now) {
    mode = next;
    modeStart = now;
    const shop = wires.get('shop');
    const r2 = wires.get('r2');
    if (next === 'deliver') {
      versions += 1;
      ui.versions.textContent = String(versions);
      ui.shop.classList.replace('is-copying', 'is-done');
      ui.phase.textContent = t.copiedNow;
      ui.pct.textContent = '';
      ui.speed.textContent = '';
      ui.dockPct.textContent = '100 %';
      ui.dockPhase.textContent = t.deliveringR2;
      ui.bar.style.width = '100%';
      ui.dockBar.style.width = '100%';
      ui.r2.classList.add('is-delivering');
      ui.r2Status.lastChild.textContent = ` ${t.delivering}`;
      ui.ringArka.style.strokeDasharray = '7 100';
      if (shop) setWireState(shop, 'ok');
      if (r2) setWireState(r2, 'deliver');
      placeLabel();
    } else if (next === 'rest') {
      ui.r2.classList.remove('is-delivering');
      ui.r2Status.lastChild.textContent = ` ${t.upToDate}`;
      if (r2) setWireState(r2, 'ok');
    } else if (next === 'copy') {
      ui.shop.classList.replace('is-done', 'is-copying');
      ui.ringArka.style.strokeDasharray = '';
      if (shop) setWireState(shop, 'copy');
      placeLabel();
    }
  }

  function moveParticles(now) {
    for (const wire of wires.values()) {
      if (!wire.particles.length) continue;
      const dur = wire.state === 'copy' ? 2200 : 1500;
      const t = (now % dur) / dur;
      for (const p of wire.particles) {
        const f = (t + Number(p.dataset.offset)) % 1;
        const pt = wire.path.getPointAtLength(f * wire.len);
        p.setAttribute('cx', pt.x.toFixed(1));
        p.setAttribute('cy', pt.y.toFixed(1));
        p.setAttribute('opacity', String(Math.min(1, f * 6, (1 - f) * 6)));
      }
    }
  }

  let raf = 0;
  let visible = true;
  function frame(now) {
    const elapsed = now - modeStart;
    if (mode === 'copy') {
      const pct = Math.min(100, (elapsed / COPY_MS) * 100);
      renderCopy(pct, now);
      if (pct >= 100) enter('deliver', now);
    } else if (mode === 'deliver' && elapsed > DELIVER_MS) {
      enter('rest', now);
    } else if (mode === 'rest' && elapsed > REST_MS) {
      enter('copy', now);
    }
    moveParticles(now);
    raf = requestAnimationFrame(frame);
  }

  function start() {
    if (raf || reduced.matches || !visible || document.hidden) return;
    // Reanuda donde se quedó (no salta la barra al volver a la pestaña)
    modeStart = performance.now() - pausedElapsed;
    raf = requestAnimationFrame(frame);
  }
  let pausedElapsed = COPY_MS * 0.39;
  function stop() {
    if (!raf) return;
    cancelAnimationFrame(raf);
    raf = 0;
    pausedElapsed = performance.now() - modeStart;
  }

  // ── Arranque ───────────────────────────────────────────────
  layout();
  renderCopy(39, 0);

  let resizeQueued = false;
  new ResizeObserver(() => {
    if (resizeQueued) return;
    resizeQueued = true;
    requestAnimationFrame(() => { resizeQueued = false; layout(); });
  }).observe(canvas);
  document.fonts?.ready.then(layout);

  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) start(); else stop();
  }).observe(canvas);
  document.addEventListener('visibilitychange', () => (document.hidden ? stop() : start()));
  reduced.addEventListener('change', () => { stop(); layout(); start(); });

  start();
}
