// Punto de entrada de la portada de la suite: nav, aparición al hacer scroll
// y versiones en vivo de Arka Backup y Arka Git.

import * as nav from '/js/modules/nav.js';
import * as reveal from '/js/modules/reveal.js';
import * as versions from './versions.js';

document.documentElement.classList.replace('no-js', 'js');

const modules = [
  [nav, '[data-module="nav"]'],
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
