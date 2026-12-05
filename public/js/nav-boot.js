// Arranca la navegación por separado del resto de la página. Así el menú
// funciona aunque falle un módulo pesado (releases, esquema, galería…).

import * as nav from './modules/nav.js';

const root = document.querySelector('[data-module="nav"]');
if (root) {
  try {
    nav.init(root);
  } catch (err) {
    console.error('[arka] fallo al iniciar nav', err);
  }
}
