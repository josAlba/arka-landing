// Configuración compartida por los módulos. Al publicar una versión de Arka,
// actualiza FALLBACK_VERSION y RELEASE_SUMMARIES (ver AGENTS.md §4.4).

export const REPO = 'josAlba/Arka';
export const REPO_URL = `https://github.com/${REPO}`;
export const RELEASES_API = `https://api.github.com/repos/${REPO}/releases?per_page=8`;
export const FALLBACK_VERSION = 'v0.4.2';

// Instalador de cada tarjeta de descarga (data-asset) → patrón del fichero en la release.
export const ASSETS = {
  mac: /_universal\.dmg$/i,
  win: /_x64-setup\.exe$/i,
  appimage: /_amd64\.AppImage$/i,
  deb: /_amd64\.deb$/i,
};

// Resumen de cada versión (el cuerpo de las releases solo trae instrucciones de instalación).
export const RELEASE_SUMMARIES = {
  'v0.4.2': 'macOS ya no pide permiso al llavero varias veces seguidas e icono con la rejilla de Apple',
  'v0.4.1': 'La programación sigue la zona horaria del sistema y el bastión SFTP funciona en terminal, git y bases de datos',
  'v0.4.0': 'Logo nuevo, SFTP por bastión, llavero único en macOS y arranque mucho más ligero',
  'v0.3.3': 'Copias SFTP mucho más rápidas en webs grandes, unidades de red en Windows y tamaño real de las bases MySQL',
  'v0.3.2': 'Alta de servidores guiada, restauración segura por defecto y certificados TLS fijados en las bases de datos',
  'v0.3.1': 'Copias incrementales deduplicadas, arka-restore y límite de ancho de banda',
  'v0.2.1': 'La configuración exportada lleva los destinos, esquema en modo Radial y menú Servidores',
  'v0.2.0': 'Destinos en la nube, pruebas de restauración, SQLite, MongoDB, Redis y volúmenes Docker',
  'v0.1.4': 'Vistas de detalle, pestañas Git y Bases de datos, túnel SSH más fácil',
  'v0.1.1': 'Panel rápido en pantallas de alta densidad e icono sin parpadeo',
  'v0.1.0': 'Primera versión pública',
};

export const CACHE_KEY = 'arka:releases';
export const CACHE_TTL_MS = 10 * 60 * 1000;
