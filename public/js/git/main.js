// Punto de entrada de la landing de Arka Git. Reutiliza los módulos genéricos
// de la landing principal y la lista de releases con la configuración de Git.

import * as nav from '/js/modules/nav.js';
import * as reveal from '/js/modules/reveal.js';
import * as gallery from '/js/modules/gallery.js';
import * as platform from '/js/modules/platform.js';
import { createReleases } from '/js/modules/releases.js';
import {
  RELEASES_API, ASSETS, RELEASE_SUMMARIES, CACHE_KEY, CACHE_TTL_MS, REPO_URL,
} from './config.js';

document.documentElement.classList.replace('no-js', 'js');

const initReleases = createReleases({
  releasesApi: RELEASES_API,
  assets: ASSETS,
  summaries: RELEASE_SUMMARIES,
  cacheKey: CACHE_KEY,
  cacheTtlMs: CACHE_TTL_MS,
  repoUrl: REPO_URL,
});

const modules = [
  [nav, '[data-module="nav"]'],
  [gallery, 'body'], // el visor recoge los [data-lightbox] de toda la página
  [platform, 'body'],
  [{ init: initReleases }, '[data-module="download"]'],
  [reveal, 'body'],
];

for (const [mod, selector] of modules) {
  const root = document.querySelector(selector);
  if (!root) continue;
  try {
    mod.init(root);
  } catch (err) {
    console.error(`[arka git] fallo al iniciar ${selector}`, err);
  }
}
