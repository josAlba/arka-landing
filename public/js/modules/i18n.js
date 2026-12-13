// Textos que generan los módulos JS, en el idioma de la página (<html lang>).
// Las páginas en inglés viven bajo /en/ y llevan lang="en"; el resto, español.

export const lang = document.documentElement.lang?.toLowerCase().startsWith('en') ? 'en' : 'es';
export const locale = lang === 'en' ? 'en-GB' : 'es-ES';

const STRINGS = {
  es: {
    pickInstaller: (os) => `Elegir instalador para ${os}`,
    seeInstallers: 'Ver instaladores',
    otherSystems: 'Otros sistemas y formatos',
    releaseNotes: 'Notas de la versión en GitHub',
    latest: 'Última',
    prerelease: 'Preliminar',
    latestStatus: (tag, date) => `Última versión: ${tag}, publicada el ${date}.`,
    checkLatest: 'Comprueba la última versión en GitHub',
    openMenu: 'Abrir menú',
    closeMenu: 'Cerrar menú',
    faster: 'más rápido',
    phaseExtract: 'Extrayendo',
    phaseCompress: 'Comprimiendo',
    phaseVerify: 'Verificando',
    phaseSave: 'Guardando',
    copiedNow: 'Copiada ahora',
    deliveringR2: 'Entregando a R2',
    delivering: 'Entregando…',
    upToDate: 'Al día',
  },
  en: {
    pickInstaller: (os) => `Choose installer for ${os}`,
    seeInstallers: 'See installers',
    otherSystems: 'Other systems and formats',
    releaseNotes: 'Release notes on GitHub',
    latest: 'Latest',
    prerelease: 'Pre-release',
    latestStatus: (tag, date) => `Latest version: ${tag}, published ${date}.`,
    checkLatest: 'Check the latest version on GitHub',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    faster: 'faster',
    phaseExtract: 'Extracting',
    phaseCompress: 'Compressing',
    phaseVerify: 'Verifying',
    phaseSave: 'Saving',
    copiedNow: 'Copied just now',
    deliveringR2: 'Delivering to R2',
    delivering: 'Delivering…',
    upToDate: 'Up to date',
  },
};

export const t = STRINGS[lang];
