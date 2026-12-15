// Punto de entrada. Solo importa e inicia módulos; cada uno vive en js/modules/.
// Un módulo que falla no rompe los demás: la página funciona también sin JS.

import * as tour from '/js/modules/tour-deck.js';
import * as reveal from './modules/reveal.js';
import * as schematic from './modules/schematic.js';
import * as gallery from './modules/gallery.js';
import * as releases from './modules/releases.js';
import * as platform from './modules/platform.js';

document.documentElement.classList.replace('no-js', 'js');

const modules = [
  [tour, '[data-module="tour"]'],
  [schematic, '[data-module="schematic"]'],
  [gallery, 'body'], // el visor recoge los [data-lightbox] de toda la página
  [platform, 'body'],
  [releases, '[data-module="download"]'],
  [reveal, 'body'],
];

for (const [mod, selector] of modules) {
  const root = document.querySelector(selector);
  if (!root) continue;
  try {
    mod.init(root);
  } catch (err) {
    console.error(`[arka] fallo al iniciar ${selector}`, err);
  }
}
