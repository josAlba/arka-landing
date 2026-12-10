// Punto de entrada de la portada de la suite: aparición al hacer scroll
// y versiones en vivo de Arka Backup, Arka Git y Arka DB. El nav va en nav-boot.js.

import * as reveal from '/js/modules/reveal.js';
import * as showcase from './showcase.js';

document.documentElement.classList.replace('no-js', 'js');

const modules = [
  [showcase, '.suite-hero'],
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

// Las versiones ya están en el HTML. GitHub se consulta tras la carga inicial.
async function refreshVersions() {
  try {
    const versions = await import('./versions.js');
    await versions.init(document.body);
  } catch (err) {
    console.warn('[arka suite] se mantienen las versiones publicadas', err);
  }
}

if (document.readyState === 'complete') refreshVersions();
else window.addEventListener('load', refreshVersions, { once: true });
