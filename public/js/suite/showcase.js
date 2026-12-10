// Cada vista previa conserva su enlace normal a la landing de producto.
export function init(root) {
  const picker = root.querySelector('.suite-picker');
  const cards = [...root.querySelectorAll('.suite-window')];

  function select(index) {
    cards.forEach((card, i) => {
      card.hidden = i !== index;
      picker.children[i].setAttribute('aria-pressed', String(i === index));
    });
    root.dataset.product = cards[index].getAttribute('href').split('/')[1];
  }

  cards.forEach((card, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    const icon = card.querySelector('.suite-window__head img').cloneNode();
    icon.width = icon.height = 26;
    button.append(icon, card.querySelector('.suite-window__name b').textContent.replace('Arka ', ''));
    button.addEventListener('click', () => select(index));
    picker.append(button);
  });
  select(0);
  picker.hidden = false;
  root.classList.add('has-preview');
}
