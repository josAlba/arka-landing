// Configuración de la landing de Arka DB. Al publicar una versión nueva,
// actualiza FALLBACK_VERSION y RELEASE_SUMMARIES (ver AGENTS.md §4.4).
// Las versiones de Arka DB son preliminares: se lee la lista /releases, no /releases/latest.

export const REPO = 'josAlba/Arka-db';
export const REPO_URL = `https://github.com/${REPO}`;
export const RELEASES_API = `https://api.github.com/repos/${REPO}/releases?per_page=8`;
export const FALLBACK_VERSION = 'v0.7.1';

// Instalador de cada enlace (data-asset) → patrón del fichero en la release.
// Las claves mac/win/appimage son las que usa platform.js para el botón del hero.
export const ASSETS = {
  mac: /_aarch64\.dmg$/i,
  macIntel: /_x64\.dmg$/i,
  win: /_x64-setup\.exe$/i,
  msi: /_x64_en-US\.msi$/i,
  appimage: /_amd64\.AppImage$/i,
  deb: /_amd64\.deb$/i,
  sums: /^SHA256SUMS$/,
};

// Resumen de cada versión (del CHANGELOG de Arka-db).
export const RELEASE_SUMMARIES = {
  'v0.7.1': 'Arreglos de conexiones, copias y capturas del rediseño Atlas estelar',
  'v0.7.0': 'Atlas estelar: mapa, grafo, consulta flexible, datos y migraciones',
  'v0.2.0': 'Primera versión con instaladores: conexiones, inicio animado, grafo y asistente',
};

// Los mismos resúmenes para /en/db/ (main.js elige por el idioma de la página).
export const RELEASE_SUMMARIES_EN = {
  'v0.7.1': 'Fixes for connections, backups and screenshots of the Star Atlas redesign',
  'v0.7.0': 'Star Atlas: map, graph, flexible query, data and migrations',
  'v0.2.0': 'First release with installers: connections, animated home, graph and assistant',
};

export const CACHE_KEY = 'arka-db:releases';
export const CACHE_TTL_MS = 10 * 60 * 1000;
