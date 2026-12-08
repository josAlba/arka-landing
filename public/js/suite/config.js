// Fuentes de versión de los productos de la suite.
// Arka DB solo publica versiones preliminares, que /releases/latest no devuelve:
// para ella se lee la lista /releases y se toma la primera.

export const SOURCES = [
  {
    key: 'arka',
    name: 'Arka Backup',
    api: 'https://api.github.com/repos/josAlba/Arka/releases/latest',
    url: 'https://github.com/josAlba/Arka/releases/latest',
  },
  {
    key: 'git',
    name: 'Arka Git',
    api: 'https://api.github.com/repos/josAlba/Arka-git/releases/latest',
    url: 'https://github.com/josAlba/Arka-git/releases/latest',
  },
  {
    key: 'db',
    name: 'Arka DB',
    api: 'https://api.github.com/repos/josAlba/Arka-db/releases?per_page=1',
    url: 'https://github.com/josAlba/Arka-db/releases',
  },
];

export const CACHE_KEY = 'arka-suite:versions';
export const CACHE_TTL_MS = 10 * 60 * 1000;
