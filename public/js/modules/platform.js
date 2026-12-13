// Detecta el sistema operativo del visitante: resalta su tarjeta de descarga y
// convierte el botón principal del hero en «Descargar para …».
import { t } from './i18n.js';

const LABELS = { mac: 'macOS', win: 'Windows', linux: 'Linux' };
export function detectPlatform() {
  const ua = navigator.userAgent;
  const hint = (navigator.userAgentData?.platform || navigator.platform || '').toLowerCase();
  if (/android|iphone|ipad|ipod/i.test(ua) || (hint.includes('mac') && navigator.maxTouchPoints > 1)) return 'mobile';
  if (hint.includes('mac') || /mac os x/i.test(ua)) return 'mac';
  if (hint.includes('win') || /windows/i.test(ua)) return 'win';
  if (hint.includes('linux') || /linux|x11/i.test(ua)) return 'linux';
  return 'unknown';
}

export function init(root) {
  const os = detectPlatform();
  const hero = root.querySelector('[data-hero-download]');
  const heroLabel = root.querySelector('[data-hero-label]');

  const cards = [...root.querySelectorAll('.dl-card[data-platform]')];
  const current = cards.filter(card => card.dataset.platform === os);
  if (hero && heroLabel) {
    hero.href = '#descargar';
    heroLabel.textContent = current.length ? t.pickInstaller(LABELS[os]) : t.seeInstallers;
  }
  if (!current.length) return;
  current.forEach(card => card.classList.add('is-current'));

  const grid = current[0].parentElement;
  const details = document.createElement('details');
  details.className = 'download__others';
  const summary = document.createElement('summary');
  summary.textContent = t.otherSystems;
  const alternatives = document.createElement('div');
  alternatives.className = grid.className;
  details.append(summary, alternatives);
  cards.filter(card => card.dataset.platform !== os).forEach(card => alternatives.append(card));
  grid.after(details);
}
