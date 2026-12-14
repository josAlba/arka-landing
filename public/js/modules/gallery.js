// Visor de capturas con <dialog>: abre cualquier [data-lightbox] de la página,
// navega con ← → y cierra con Escape devolviendo el foco. Sin JS, el enlace abre la imagen.

export function init(root) {
  initGroups(root);
  const categories = root.querySelector('.shots__categories');
  if (categories) initCategories(categories);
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

// Cada familia de capturas tiene su propio selector. Sin JS se ven todas.
function initGroups(root) {
  for (const group of root.querySelectorAll('[data-shots]')) {
    const menu = group.querySelector('.shots__choices');
    const shots = [...group.querySelectorAll('figure')];
    const select = index => shots.forEach((shot, i) => {
      shot.hidden = index !== i;
      menu.children[i].setAttribute('aria-pressed', String(index === i));
    });
    shots.forEach((shot, i) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = shot.querySelector('figcaption').textContent;
      button.addEventListener('click', () => select(i));
      menu.append(button);
    });
    select(0);
    menu.hidden = false;
  }
}

// Conserva la última captura elegida al volver a una categoría.
function initCategories(menu) {
  const groups = [...menu.closest('.shots').querySelectorAll('[data-shots]')];
  function select(index) {
    groups.forEach((group, i) => {
      group.hidden = i !== index;
      menu.children[i].setAttribute('aria-pressed', String(i === index));
    });
  }
  groups.forEach((group, i) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = group.querySelector('h3').textContent;
    button.addEventListener('click', () => select(i));
    menu.append(button);
  });
  select(0);
  menu.hidden = false;
}
