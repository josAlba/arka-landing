# AGENTS.md — Arka Landing

Guía operativa para **agentes de IA y personas** que trabajen en este repositorio. Léela entera antes de cambiar nada.

> **Dominio:** https://arka-dev.com (URL absolutas en `canonical`, `og:image`, `robots.txt` y `sitemap.xml`).
> **Producto:** [Arka](https://github.com/josAlba/Arka) — copias de seguridad de bases de datos y ficheros de tus servidores, con un esquema animado en vivo (Rust + Tauri 2).
> **Fuente de verdad del contenido:** el [README](https://github.com/josAlba/Arka/blob/main/README.md) y el [CHANGELOG](https://github.com/josAlba/Arka/blob/main/CHANGELOG.md) de Arka. La landing **nunca** promete una función que no esté ahí.
> **Fuente de verdad visual:** [`ui/src/design-system/tokens.css`](https://github.com/josAlba/Arka/blob/main/ui/src/design-system/tokens.css) y las capturas de [`docs/ui/screenshots/`](https://github.com/josAlba/Arka/tree/main/docs/ui/screenshots).

---

## 1. Qué es esto

Una landing **100 % estática** (HTML + CSS + JavaScript nativo, sin framework, sin paso de compilación) que se despliega en **Cloudflare Workers con static assets** (sin código de Worker). Explica qué hace Arka, enseña su esquema animado, muestra capturas y lleva a las **descargas de las Releases** de GitHub.

Principios:

1. **Todo estático.** Sin `npm install`, sin bundler, sin SSR. Lo que hay en `public/` es exactamente lo que se sirve.
2. **Mejora progresiva.** La página se lee completa sin JavaScript: los enlaces de descarga apuntan a `releases/latest` y la versión está escrita en el HTML. El JS solo añade: animación del esquema, detección del sistema operativo, lista viva de releases y visor de capturas.
3. **Por módulos.** Cada sección de la página es un módulo con su bloque HTML, su hoja CSS y (si la necesita) su módulo JS, con el **mismo nombre**.
4. **Fiel a la app.** Colores, tipografías, radios y lenguaje de líneas (verde = al día, ámbar = aviso, rojo = error, discontinua = pendiente, partículas = copiando) salen de los tokens de Arka.
5. **En español**, con el mismo tono del README de Arka: frases cortas, concretas, sin jerga de marketing.

---

## 2. Mapa del repositorio

```
public/                         ← static assets que sirve el Worker (no hay build)
  index.html                    Página única. Cada sección: <section data-module="…">.
  404.html                      Página de error (not_found_handling = "404-page").
  _headers                      Cabeceras HTTP: seguridad (CSP) y caché.
  .assetsignore                 Ficheros de public/ que no se suben.
  _redirects                    Atajos: /descargar, /github, /releases, /changelog.
  robots.txt  sitemap.xml  site.webmanifest
  assets/
    brand/                      Icono, favicon, imagen OG.
    screenshots/                Capturas de Arka en WebP (1600 px de ancho).
  css/
    tokens.css                  Copia adaptada de los tokens de Arka. ÚNICO sitio con colores crudos.
    base.css                    Reset, tipografía, utilidades (.container, .sr-only, .mono…).
    components/                 Piezas reutilizables: buttons, cards, chips, window (marco de app).
    sections/                   Una hoja por módulo de página (nav, hero, schematic, …).
  js/
    main.js                     Punto de entrada (type="module"). Solo importa e inicia módulos.
    config.js                   Repositorio, versión de respaldo y nombres de los instaladores.
    modules/                    Un fichero por comportamiento. Exporta `init(root)`.
wrangler.toml                   Worker con [assets] directory = "./public". NO usar pages_build_output_dir.
```

### 2.1 Módulos de página

| Módulo (`data-module`) | HTML (`index.html`) | CSS | JS |
|---|---|---|---|
| `nav` | `<header class="nav">` | `sections/nav.css` | `modules/nav.js` |
| `hero` | `#inicio` | `sections/hero.css` | `modules/platform.js` (CTA según SO) |
| `schematic` | dentro de `#inicio` | `sections/schematic.css` | `modules/schematic.js` |
| `flow` | `#como-funciona` | `sections/flow.css` | — |
| `features` | `#funciones` | `sections/features.css` | — |
| `sources` | `#compatibilidad` | `sections/sources.css` | — |
| `gallery` | `#capturas` | `sections/gallery.css` | `modules/gallery.js` |
| `security` | `#seguridad` | `sections/security.css` | — |
| `download` | `#descargar` | `sections/download.css` | `modules/releases.js`, `modules/platform.js` |
| `footer` | `<footer>` | `sections/footer.css` | — |
| (transversal) | `[data-reveal]` | `base.css` | `modules/reveal.js` |

**Añadir un módulo:** bloque `<section id="…" data-module="nombre">` en `index.html` → `css/sections/nombre.css` enlazado en el `<head>` en el orden de la página → si tiene comportamiento, `js/modules/nombre.js` con `export function init(root)` y registro en `main.js`. Actualiza la tabla de arriba.

---

## 3. Desarrollo local

No hay dependencias. Cualquier servidor estático vale:

```bash
python3 -m http.server 8788 --directory public   # http://localhost:8788
# o, con las cabeceras, redirecciones y 404 reales de Cloudflare:
npx wrangler dev
```

No abras `index.html` con `file://`: los módulos ES no cargan.

### Despliegue (Cloudflare Workers + static assets)

- El proyecto de Cloudflare es un **Worker** conectado al repo (Workers Builds): **Build command:** *(vacío)* · **Deploy command:** `npx wrangler deploy` · **Root directory:** `/`.
- `wrangler.toml` debe tener la sección `[assets]`; si se pone `pages_build_output_dir`, `wrangler deploy` falla con «Missing entry-point to Worker script or to assets directory».
- Comprobar antes de subir: `npx wrangler deploy --dry-run`.
- Cada push a `main` despliega producción.

---

## 4. Reglas (no negociables)

### 4.1 HTML
- Semántico: un solo `<h1>`, jerarquía de encabezados sin saltos, `<nav>`, `<main>`, `<section aria-labelledby>`, `<footer>`.
- Toda imagen lleva `alt` descriptivo, `width`/`height` (evita saltos de maquetación) y `loading="lazy"` salvo la del primer pantallazo.
- Los enlaces externos llevan `rel="noopener"`. Los de descarga apuntan a GitHub Releases; **nunca** se alojan binarios aquí.
- Sin `onclick=` ni estilos en línea (la CSP los bloquea). Los datos que necesita el JS van en atributos `data-*`.

### 4.2 CSS
- **Colores solo vía `var(--token)`** de `tokens.css`. Si falta un color, se añade un token, no un hex suelto.
- Mobile-first; puntos de corte `640px`, `900px`, `1200px`. A 360 px de ancho no hay scroll horizontal.
- Prefijo por módulo (`.hero__title`, `.dl-card`) para que una hoja no pise a otra. BEM ligero.
- Animaciones con `transform`/`opacity`, y **todas** desactivadas o reducidas con `@media (prefers-reduced-motion: reduce)` (como hace la app: líneas fijas, sin partículas).
- Tema oscuro por defecto (como Arka); el tema claro sigue `prefers-color-scheme: light` con los tokens claros de la app.

### 4.3 JavaScript
- ES modules nativos, sin dependencias ni CDNs de scripts. Cada módulo exporta `init(root)` y no toca nada fuera de su `root`.
- Si un módulo falla, la página sigue funcionando (`main.js` aísla cada `init` en `try/catch`).
- `releases.js` llama a `https://api.github.com/repos/josAlba/Arka/releases` (sin token; límite 60/h por IP), guarda la respuesta en `sessionStorage` 10 min y, si falla, deja intactos los enlaces estáticos.
- Nada de rastreadores ni analítica de terceros. Si algún día hace falta, Cloudflare Web Analytics y actualizar la CSP.

### 4.4 Contenido
- Al publicar una versión nueva de Arka: actualiza `FALLBACK_VERSION` en `js/config.js`, la versión escrita en `index.html` (busca `data-version`) y, si hay funciones nuevas, las secciones `features`/`sources` a partir del CHANGELOG.
- Capturas nuevas: WebP, 1600 px de ancho, calidad ~82 (`cwebp -q 82 -resize 1600 0 in.png -o out.webp`), nombre igual que en el repo de Arka.

---

## 5. Calidad (skills de frontend)

Antes de dar un cambio por terminado, revísalo con criterio de *frontend design* (por ejemplo, la skill **impeccable** que ya usa Arka, o equivalentes):

- **Accesibilidad:** contraste AA, foco visible (`:focus-visible`), navegable con teclado (el visor de capturas cierra con Escape y devuelve el foco), `aria-live` en datos que cambian (versión cargada).
- **Rendimiento:** Lighthouse ≥ 95 en las cuatro categorías; LCP < 2 s; imágenes WebP con dimensiones; fuentes con `display=swap` y `preconnect`; JS diferido (`type="module"`).
- **Diseño:** sin plantillas genéricas de landing (degradados morados, *glassmorphism* gratuito, iconos de stock, «revolucionario»). La protagonista es la app: su esquema, sus capturas y sus estados.
- **Responsive:** prueba 360, 768, 1280 y 1920 px. El esquema pasa a vertical por debajo de 900 px.
- **Sin errores en consola** y con la página entera usable con JavaScript desactivado.
- **Enlaces:** comprueba que los de Releases, CHANGELOG y GitHub responden.

---

## 6. Qué NO hacer

- No añadir un framework, bundler, `package.json` con dependencias de ejecución ni un paso de build: rompe el principio 1.
- No copiar texto ni funciones de memoria: todo sale del README/CHANGELOG de Arka.
- No subir binarios, capturas en PNG sin optimizar ni ficheros > 1 MB a `public/`.
- No meter secretos (tokens de GitHub, de Cloudflare) en el repositorio.
