// Configuración de la landing de Arka Git. Al publicar una versión nueva,
// actualiza FALLBACK_VERSION y RELEASE_SUMMARIES (ver AGENTS.md §4.4).

export const REPO = 'josAlba/Arka-git';
export const REPO_URL = `https://github.com/${REPO}`;
export const RELEASES_API = `https://api.github.com/repos/${REPO}/releases?per_page=8`;
export const FALLBACK_VERSION = 'v0.18.0';

// Instalador de cada enlace (data-asset) → patrón del fichero en la release.
// Las claves mac/win/appimage son las que usa platform.js para el botón del hero.
export const ASSETS = {
  mac: /mac-arm64\.dmg$/i,
  macIntel: /mac-x64\.dmg$/i,
  win: /win-setup-x64\.exe$/i,
  winArm: /win-setup-arm64\.exe$/i,
  appimage: /linux-x86_64\.AppImage$/i,
  appimageArm: /linux-aarch64\.AppImage$/i,
  deb: /linux-amd64\.deb$/i,
  debArm: /linux-arm64\.deb$/i,
  rpm: /linux-x86_64\.rpm$/i,
  rpmArm: /linux-aarch64\.rpm$/i,
};

// Resumen de cada versión (el cuerpo de las releases solo trae descargas).
export const RELEASE_SUMMARIES = {
  'v0.18.0': 'Benchmarks reproducibles, Memoria incremental real y git con límites de tiempo',
  'v0.17.0': 'Selector de modelo de IA junto a cada acción y progreso del análisis de mejoras',
  'v0.16.0': 'La IA revisa los commits y los guarda en la Memoria, con vistas Mapa e Historia',
  'v0.15.0': 'Errores que enseñan, paleta ampliada, reset con vista previa y un solo sistema de diseño',
  'v0.14.0': 'Bisect guiado, parches, sparse checkout, Git LFS y mejoras de código con IA',
  'v0.13.0': 'Revisión de código, hooks, firmas GPG/SSH, comparar ramas y claves SSH',
  'v0.12.0': 'Salud como panel, fetch automático, remotos por SSH, reflog y submódulos',
  'v0.11.0': 'Arrastrar ramas en el grafo y Memoria a todo el ancho',
  'v0.10.0': 'Añadir repositorio: abrir, clonar, crear o escanear desde un solo diálogo',
  'v0.9.0': 'Nuevo Inicio, integraciones con GitHub, GitLab y Bitbucket y clonado por pasos',
  'v0.8.0': 'Cambios sin commit dentro del grafo y botón de terminal',
  'v0.7.0': 'Asistente redimensionable o en ventana aparte y barra lateral plegable',
  'v0.6.0': 'Grafo inmersivo estilo metro, paneles redimensionables y nuevo logo',
  'v0.5.1': 'Agente interno de solo lectura y modo Plan con descarga Markdown',
  'v0.5.0': 'Memoria del repositorio en el chat, avatares en el grafo y columnas configurables',
  'v0.4.1': 'Diff de archivos en el centro, detección de gh y menú de perfil',
  'v0.4.0': 'Worktrees, terminales, GitHub con PRs e issues, IA ampliada y conflictos en tres paneles',
  'v0.3.0': 'Rediseño visual completo, barra estilo GitKraken e identidad por pasos',
  'v0.2.2': 'Firma ad-hoc corregida en macOS y smoke test más estable',
  'v0.2.1': 'Ajustes de IA claros en Linux cuando no hay llavero del sistema',
  'v0.2.0': 'Arka Git pasa a Rust: Tauri 2 y Leptos, instaladores más pequeños',
  'v0.1.1': 'Instalador de Windows corregido y varios arreglos de interfaz',
  'v0.1.0': 'Primera versión: proyectos, grafo, cambios, commit, ramas e IA',
};

export const CACHE_KEY = 'arka-git:releases';
export const CACHE_TTL_MS = 10 * 60 * 1000;

// Los mismos resúmenes para /en/git/ (main.js elige por el idioma de la página).
export const RELEASE_SUMMARIES_EN = {
  'v0.18.0': 'Reproducible benchmarks, truly incremental Memory and time limits for git',
  'v0.17.0': 'AI model picker next to every action and progress for the improvements analysis',
  'v0.16.0': 'AI reviews commits and stores them in Memory, with Map and History views',
  'v0.15.0': 'Errors that teach, a larger palette, reset preview and a single design system',
  'v0.14.0': 'Guided bisect, patches, sparse checkout, Git LFS and AI code improvements',
  'v0.13.0': 'Code review, hooks, GPG/SSH signatures, branch comparison and SSH keys',
  'v0.12.0': 'Health dashboard, automatic fetch, SSH remotes, reflog and submodules',
  'v0.11.0': 'Drag branches in the graph and full-width Memory',
  'v0.10.0': 'Add repository: open, clone, create or scan from a single dialog',
  'v0.9.0': 'New Home, GitHub, GitLab and Bitbucket integrations and step-by-step cloning',
  'v0.8.0': 'Uncommitted changes inside the graph and a terminal button',
  'v0.7.0': 'Resizable assistant or in its own window, and a collapsible sidebar',
  'v0.6.0': 'Immersive metro-style graph, resizable panels and a new logo',
  'v0.5.1': 'Read-only internal agent and Plan mode with Markdown download',
  'v0.5.0': 'Repository memory in the chat, avatars in the graph and configurable columns',
};
