// Punto de entrada de la portada de la suite: aparición al hacer scroll
// y versiones en vivo de Arka Backup, Arka Git y Arka DB. El nav va en nav-boot.js.

import * as reveal from '/js/modules/reveal.js';
import * as showcase from './showcase.js';
import * as versions from './versions.js';

document.documentElement.classList.replace('no-js', 'js');

const modules = [
  [showcase, '.suite-hero'],
  [versions, 'body'],
  [reveal, 'body'],
];

for (const [mod, selector] of modules) {
  const root = document.querySelector(selector);
  if (!root) continue;
  try {
    mod.init(root);
  } catch (err) {
    console.error(`[arka suite] fallo al iniciar ${selector}`, err);
  }
}
