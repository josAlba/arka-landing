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

// Los mismos resúmenes para /en/backup/ (releases.js elige por el idioma de la página).
export const RELEASE_SUMMARIES_EN = {
  'v0.4.2': 'macOS no longer asks for keychain access several times in a row, and an icon on Apple’s grid',
  'v0.4.1': 'Scheduling follows the system time zone and the SFTP bastion works in terminal, git and databases',
  'v0.4.0': 'New logo, SFTP through a bastion, a single keychain on macOS and a much lighter start-up',
  'v0.3.3': 'Much faster SFTP backups on large sites, network drives on Windows and real MySQL database size',
  'v0.3.2': 'Guided server setup, safe restore by default and pinned TLS certificates for databases',
  'v0.3.1': 'Deduplicated incremental backups, arka-restore and bandwidth limit',
  'v0.2.1': 'Exported configuration includes destinations, Radial schematic mode and a Servers menu',
  'v0.2.0': 'Cloud destinations, restore tests, SQLite, MongoDB, Redis and Docker volumes',
  'v0.1.4': 'Detail views, Git and Databases tabs, easier SSH tunnel',
  'v0.1.1': 'Fast panel on high-density screens and an icon without flicker',
  'v0.1.0': 'First public release',
};

export const CACHE_KEY = 'arka:releases';
export const CACHE_TTL_MS = 10 * 60 * 1000;
