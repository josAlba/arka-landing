<div align="center">

<img src="public/assets/brand/icon-512.png" width="96" alt="Arka" />

# Arka · Landing

**Web oficial de [Arka](https://github.com/josAlba/Arka): copias de seguridad de las bases de datos y los ficheros de tus servidores, guardadas en tu equipo.**

[![Cloudflare Pages](https://img.shields.io/badge/Cloudflare-Pages-f38020?logo=cloudflare&logoColor=white)](https://pages.cloudflare.com)
[![Estático](https://img.shields.io/badge/HTML%20%2B%20CSS%20%2B%20JS-sin%20build-34d399)](#)
[![Licencia](https://img.shields.io/badge/licencia-GPL--3.0-blue)](LICENSE)

</div>

![Esquema de Arka](public/assets/brand/og.jpg)

## Qué hay aquí

Una landing **100 % estática** (HTML, CSS y JavaScript nativo, sin framework ni paso de build) que:

- Recrea el **esquema animado** de Arka: servidores → este equipo → destinos, con líneas que cambian de color según el estado y una copia simulada en curso.
- Explica **qué hace** Arka (copias, destinos y retención, restauración, programación, herramientas) con capturas reales de la app.
- Enlaza a las **descargas de [GitHub Releases](https://github.com/josAlba/Arka/releases)**: detecta tu sistema operativo y lee la última versión de la API de GitHub; sin JavaScript, los enlaces estáticos siguen funcionando.

## Estructura

```
public/            ← lo que se publica (Cloudflare Pages: output dir = public)
  index.html       una sección por módulo: <section data-module="…">
  css/             tokens.css · base.css · components/ · sections/<módulo>.css
  js/              main.js · config.js · modules/<módulo>.js
  assets/          brand/ y screenshots/ (WebP)
  _headers         CSP, seguridad y caché
  _redirects       /descargar, /github, /releases, /latest, /changelog
AGENTS.md          reglas para agentes de IA y personas (léelo antes de tocar nada)
wrangler.toml      configuración de Pages
```

Los detalles (módulos, convenciones, calidad y qué no hacer) están en **[AGENTS.md](AGENTS.md)**.

## Desarrollo local

No hay dependencias que instalar:

```bash
python3 -m http.server 8788 --directory public
```

Abre http://localhost:8788. Para probar también `_headers` y `_redirects`:

```bash
npx wrangler pages dev public
```

## Despliegue en Cloudflare Pages

1. **Workers & Pages → Create → Pages → Connect to Git** y elige este repositorio.
2. **Framework preset:** None · **Build command:** *(vacío)* · **Build output directory:** `public`.
3. Cada push a `main` publica producción y cada rama genera una *preview*.

O desde la terminal:

```bash
npx wrangler pages deploy public --project-name arka-landing
```

> Si usas un dominio propio, actualiza las URL absolutas de `index.html` (`canonical`, `og:image`), `robots.txt` y `sitemap.xml`.

## Nueva versión de Arka

1. Cambia `FALLBACK_VERSION` y añade el resumen en `RELEASE_SUMMARIES` (`public/js/config.js`).
2. Sustituye la versión anterior en `public/index.html` (textos `data-version` y enlaces de descarga).
3. Si hay funciones nuevas, añádelas a partir del [CHANGELOG](https://github.com/josAlba/Arka/blob/main/CHANGELOG.md).

## Licencia

[GPL-3.0](LICENSE), como Arka. Las capturas y la marca pertenecen al proyecto Arka.
