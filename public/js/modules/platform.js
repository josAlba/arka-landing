// Detecta el sistema operativo del visitante: resalta su tarjeta de descarga y
// convierte el botón principal del hero en «Descargar para …».

const LABELS = { mac: 'macOS', win: 'Windows', linux: 'Linux' };
const PRIMARY_ASSET = { mac: 'mac', win: 'win', linux: 'appimage' };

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

  root.querySelectorAll(`.dl-card[data-platform="${os}"]`).forEach((card) => card.classList.add('is-current'));

  const sync = () => {
    if (!hero) return;
    const asset = PRIMARY_ASSET[os];
    const source = asset && root.querySelector(`[data-asset="${asset}"]`);
    if (source) {
      hero.href = source.href;
      heroLabel.textContent = `Descargar para ${LABELS[os]}`;
    } else {
      // Móvil o sistema desconocido: llevar a la sección de descargas
      hero.href = '#descargar';
      heroLabel.textContent = os === 'mobile' ? 'Ver descargas para escritorio' : 'Elegir descarga';
    }
  };

  sync();
  document.addEventListener('arka:release', sync);
}
