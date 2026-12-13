// La lupa sigue al puntero sin interferir con el enlace al producto.
export function init(root) {
  const motion = matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)');
  for (const media of root.querySelectorAll('.suite-window__media')) {
    media.addEventListener('pointermove', event => {
      if (!motion.matches) return;
      const rect = media.getBoundingClientRect();
      media.style.setProperty('--preview-x', (event.clientX - rect.left) / rect.width * 100 + '%');
      media.style.setProperty('--preview-y', (event.clientY - rect.top) / rect.height * 100 + '%');
    });
  }
}
