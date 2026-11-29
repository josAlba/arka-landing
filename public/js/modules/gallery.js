// Visor de capturas con <dialog>: abre cualquier [data-lightbox] de la página,
// navega con ← → y cierra con Escape devolviendo el foco. Sin JS, el enlace abre la imagen.

export function init(root) {
  const dialog = root.querySelector('[data-lightbox-dialog]');
  if (!dialog || typeof dialog.showModal !== 'function') return;

  const links = [...root.querySelectorAll('a[data-lightbox]')];
  const img = dialog.querySelector('[data-lightbox-img]');
  const title = dialog.querySelector('[data-lightbox-title]');
  const count = dialog.querySelector('[data-lightbox-count]');
  let index = 0;
  let opener = null;

  const show = (i) => {
    index = (i + links.length) % links.length;
    const link = links[index];
    const thumb = link.querySelector('img');
    img.src = link.href;
    img.alt = thumb?.alt || link.dataset.lightbox;
    title.textContent = link.dataset.lightbox;
    count.textContent = `${index + 1} / ${links.length}`;
  };

  links.forEach((link, i) => {
    link.addEventListener('click', (e) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey) return; // abrir en pestaña nueva
      e.preventDefault();
      opener = link;
      show(i);
      dialog.showModal();
    });
  });

  dialog.querySelector('[data-lightbox-prev]').addEventListener('click', () => show(index - 1));
  dialog.querySelector('[data-lightbox-next]').addEventListener('click', () => show(index + 1));
  dialog.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') show(index - 1);
    if (e.key === 'ArrowRight') show(index + 1);
  });
  // Clic fuera de la imagen (en el fondo) cierra
  dialog.addEventListener('click', (e) => { if (e.target === dialog) dialog.close(); });
  dialog.addEventListener('close', () => { img.removeAttribute('src'); opener?.focus(); });
}
