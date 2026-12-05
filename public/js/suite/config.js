// Fuentes de versión de los dos productos de la suite.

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
];

export const CACHE_KEY = 'arka-suite:versions';
export const CACHE_TTL_MS = 10 * 60 * 1000;
