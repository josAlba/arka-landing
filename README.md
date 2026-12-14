<div align="center">

<img src="public/assets/brand/icon-512.png?v=2" width="96" alt="Arka" />

# Arka · Suite

**Web oficial de la suite Arka: [Arka Backup](https://github.com/josAlba/Arka), backups de tus servidores; [Arka Git](https://github.com/josAlba/Arka-git), cliente git visual, guiado y con IA; y [Arka DB](https://github.com/josAlba/Arka-db), gestor de bases de datos visual.**

**[arka-dev.com](https://arka-dev.com)**

[![Cloudflare Workers](https://img.shields.io/badge/Cloudflare-Workers%20static%20assets-f38020?logo=cloudflare&logoColor=white)](https://developers.cloudflare.com/workers/static-assets/)
[![Estático](https://img.shields.io/badge/HTML%20%2B%20CSS%20%2B%20JS-sin%20build-34d399)](#)
[![Licencia](https://img.shields.io/badge/licencia-GPL--3.0-blue)](LICENSE)

</div>

![Suite Arka](public/assets/brand/og-suite.jpg?v=2)

## Qué hay aquí

Una **suite de landings 100 % estáticas** (HTML, CSS y JavaScript nativo, sin framework ni paso de build):

- **`/`** — portada de la suite: presenta **Arka Backup**, **Arka Git** y **Arka DB**, sus principios comunes y las descargas de cada producto.
- **`/backup/`** — landing de Arka Backup: el **esquema animado** de servidores → equipo → destinos, funciones, capturas y descargas de [GitHub Releases](https://github.com/josAlba/Arka/releases).
- **`/git/`** — landing de [Arka Git](https://github.com/josAlba/Arka-git): recorrido por scroll de la app, funciones, benchmarks frente a git, capturas y descargas por sistema.
- **`/backup/manual/`** — manual de Arka Backup: instalar, servidores, destinos, tareas, copias, restaurar y solución de problemas.
- **`/git/manual/`** — manual de Arka Git: instalar, configurar, usar y solución de problemas.
- **`/db/manual/`** — manual de Arka DB: instalar, conexiones, esquema, consultas, datos, copias, IA y solución de problemas.
- **`/en/`**, los tres manuales en inglés (`/en/backup/manual/`, `/en/git/manual/`, `/en/db/manual/`) y las landings **`/en/backup/`**, **`/en/git/`** y **`/en/db/`** — las mismas páginas en inglés.
- **`/db/`** — landing de [Arka DB](https://github.com/josAlba/Arka-db): mapa de servidores, grafo de tablas, motores, hoja de ruta y descargas (versiones preliminares).
- Cada landing de producto usa los colores de su logo: cian → azul (Backup), violeta (Git) y ámbar → rojo (DB). La portada mantiene el verde y el azul de la suite.
- Las cuatro leen la última versión de la API de GitHub y detectan el sistema operativo; sin JavaScript, los enlaces y versiones estáticos siguen funcionando.

## Estructura

```
public/            ← lo que se publica (static assets del Worker)
  index.html       portada de la suite (Arka Backup + Arka Git + Arka DB)
  site.webmanifest manifiesto de la suite
  backup/          landing de Arka Backup (arka-dev.com/backup/) y su manifiesto
  git/             landing de Arka Git (arka-dev.com/git/) y su manifiesto
  db/              landing de Arka DB (arka-dev.com/db/) y su manifiesto
  css/             tokens.css · base.css · components/ · sections/<módulo>.css · suite/home.css · backup/backup.css · git/git.css · db/db.css
  js/              nav-boot.js · main.js · config.js · modules/<módulo>.js · suite/* · git/* · db/*
  assets/          brand/ y screenshots/ (WebP, también screenshots/git/ y screenshots/db/)
  _headers         CSP, seguridad y caché
  _redirects       /descargar, /backup, /git, /db, /github, /releases, /latest, /changelog
AGENTS.md          reglas para agentes de IA y personas (léelo antes de tocar nada)
wrangler.toml      configuración del Worker ([assets] → public/)
```

Los detalles (módulos, convenciones, calidad y qué no hacer) están en **[AGENTS.md](AGENTS.md)**.

## Marcas e iconos

Cada producto tiene su icono (el barco con la base de datos para Backup, el grafo para Git, el cilindro naranja para DB y la suma de ambos para la suite). La portada, el favicon global y el README usan el de la suite.

<p align="center">
  <img src="public/assets/brand/arka-suite-icon-256.webp?v=2" width="56" height="56" alt="Icono de la suite Arka">
  <img src="public/assets/brand/arka-icon-256.webp?v=2" width="56" height="56" alt="Icono de Arka Backup">
  <img src="public/assets/brand/arka-git-icon-256.webp?v=2" width="56" height="56" alt="Icono de Arka Git">
  <img src="public/assets/brand/arka-db-icon-256.webp" width="56" height="56" alt="Icono de Arka DB">
</p>

| Dónde | Ficheros en `public/assets/brand/` | Manifiesto |
|---|---|---|
| Suite (`/`) | `icon-32.png`, `apple-touch-icon.png`, `icon-512.png`, `arka-suite-icon-256.webp` | `/site.webmanifest` |
| Arka Backup (`/backup/`) | `arka-icon-32.png`, `arka-apple-touch-icon.png`, `arka-icon-256.webp`, `arka-icon-512.png` | `/backup/site.webmanifest` |
| Arka Git (`/git/`) | `arka-git-icon-32.png`, `arka-git-apple-touch-icon.png`, `arka-git-icon-256.webp`, `arka-git-icon-512.png` | `/git/site.webmanifest` |
| Arka DB (`/db/`) | `arka-db-icon-32.png`, `arka-db-apple-touch-icon.png`, `arka-db-icon-256.webp`, `arka-db-icon-512.png` | `/db/site.webmanifest` |

El WebP de 256 px se usa en la nav y las tarjetas; los PNG cubren favicon (32), `apple-touch` (180) y PWA (512). Las imágenes Open Graph (`og-suite.jpg`, `og.jpg`, `og-git.jpg` y `og-db.jpg`) muestran el icono del producto correspondiente. Al cambiar una marca, regenera los tamaños desde el PNG cuadrado de origen y actualiza la OG y esta tabla.

## Desarrollo local

No hay dependencias que instalar:

```bash
python3 -m http.server 8788 --directory public
```

Abre http://localhost:8788: la portada está en `/`, Arka Backup en `/backup/`, Arka Git en `/git/` y Arka DB en `/db/`. Para probar también `_headers` y `_redirects`:

```bash
npx wrangler dev
```

## Despliegue en Cloudflare (Workers + static assets)

El proyecto es un **Worker sin código** que sirve `public/` como static assets (`wrangler.toml` → `[assets]`). `_headers`, `_redirects` y `404.html` funcionan igual que en Pages.

1. **Workers & Pages → Create → Import a repository** y elige este repositorio.
2. **Build command:** *(vacío)* · **Deploy command:** `npx wrangler deploy` · **Root directory:** `/`.
3. Cada push a `main` despliega.

O desde la terminal:

```bash
npx wrangler deploy
```

> El dominio de producción es **https://arka-dev.com**. Si cambia, actualiza las URL absolutas de los cuatro `index.html` (`canonical`, `og:image`), `robots.txt` y `sitemap.xml`.

## Nueva versión de Arka Backup

1. Cambia `FALLBACK_VERSION` y añade el resumen en `RELEASE_SUMMARIES` (`public/js/config.js`).
2. Sustituye la versión anterior en `public/backup/index.html` (textos `data-version` y enlaces de descarga).
3. Actualiza la versión estática de la portada: `data-suite-version="arka"` en `public/index.html`.
4. Si hay funciones nuevas, añádelas a partir del [CHANGELOG](https://github.com/josAlba/Arka/blob/main/CHANGELOG.md).

## Nueva versión de Arka Git

1. Cambia `FALLBACK_VERSION` y añade el resumen en `RELEASE_SUMMARIES` y `RELEASE_SUMMARIES_EN` (`public/js/git/config.js`).
2. Sustituye la versión anterior en `public/git/index.html` y `public/en/git/index.html` (textos `data-version` y enlaces de descarga).
3. Actualiza la versión estática de la portada: `data-suite-version="git"` en `public/index.html`.
4. Si hay funciones nuevas, añádelas a partir del [README](https://github.com/josAlba/Arka-git/blob/main/README.md) y el [CHANGELOG](https://github.com/josAlba/Arka-git/blob/main/CHANGELOG.md).

## Nueva versión de Arka DB

1. Cambia `FALLBACK_VERSION` y añade el resumen en `RELEASE_SUMMARIES` (`public/js/db/config.js`).
2. Sustituye la versión anterior en `public/db/index.html` (textos `data-version`, enlaces de descarga y limitaciones conocidas).
3. Actualiza la versión estática de la portada: `data-suite-version="db"` en `public/index.html`.
4. Ajusta funciones, motores y hoja de ruta a partir del [README](https://github.com/josAlba/Arka-db/blob/main/README.md) y el [CHANGELOG](https://github.com/josAlba/Arka-db/blob/main/CHANGELOG.md). Mientras las versiones sean preliminares, se leen de `/releases` (no de `/releases/latest`).

## Licencia

[GPL-3.0](LICENSE), como Arka, Arka Git y Arka DB. Las capturas y las marcas pertenecen a sus proyectos.
