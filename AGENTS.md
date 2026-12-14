# AGENTS.md — Arka Landing

Guía operativa para **agentes de IA y personas** que trabajen en este repositorio. Léela entera antes de cambiar nada.

> **Dominio:** https://arka-dev.com (URL absolutas en `canonical`, `og:image`, `robots.txt` y `sitemap.xml`).
> **Productos:**
> - [Arka Backup](https://github.com/josAlba/Arka) — backups de bases de datos y ficheros, con un esquema animado en vivo (Rust + Tauri 2). Landing: `/backup/`.
> - [Arka Git](https://github.com/josAlba/Arka-git) — cliente git visual, guiado y con IA (Rust + Tauri 2 + Leptos). Landing: `/git/`.
> - [Arka DB](https://github.com/josAlba/Arka-db) — gestor de bases de datos visual y local: servidores en un mapa, tablas en un grafo (Rust + Tauri 2 + Leptos). Landing: `/db/`.
> **Fuente de verdad del contenido:** los README y CHANGELOG de [Arka](https://github.com/josAlba/Arka), [Arka Git](https://github.com/josAlba/Arka-git) y [Arka DB](https://github.com/josAlba/Arka-db). La web **nunca** promete una función que no esté ahí.
> **Fuente de verdad visual:** el **logo de cada producto** (su color de identidad), los tokens de Arka, Arka Git (`crates/arka-ui/styles.css`) y Arka DB (`docs/brand/tokens.css`), y las capturas de `docs/ui/screenshots/`, `docs/images/` y `docs/screenshots/`.

---

## 1. Qué es esto

Una **suite de landings 100 % estáticas** (HTML + CSS + JavaScript nativo, sin framework ni paso de compilación) que se despliega en **Cloudflare Workers con static assets** (sin código de Worker):

- **`/`** — portada de la suite: presenta Arka Backup, Arka Git y Arka DB y lleva a cada producto.
- **`/backup/`** — landing de Arka Backup: esquema animado, funciones, capturas y descargas.
- **`/git/`** — landing de Arka Git: grafo, worktrees, GitHub, IA, capturas y descargas.
- **`/db/`** — landing de Arka DB: mapa de servidores, grafo de tablas, motores, hoja de ruta y descargas.
- **`/backup/manual/`** — manual (wiki) de Arka Backup: instalar, servidores, destinos, tareas, copias, restaurar y solución de problemas.
- **`/git/manual/`** — manual (wiki) de Arka Git: instalar, configurar, usar y solución de problemas.
- **`/db/manual/`** — manual (wiki) de Arka DB: instalar, conexiones, esquema, consultas, datos, copias, IA y solución de problemas.
- **`/en/…`** — versiones en inglés de todas las páginas: `/en/`, `/en/backup/`, `/en/backup/manual/`, `/en/git/`, `/en/git/manual/`, `/en/db/` y `/en/db/manual/`.

Principios:

1. **Todo estático.** Sin `npm install`, sin bundler, sin SSR. Lo que hay en `public/` es exactamente lo que se sirve.
2. **Mejora progresiva.** Las páginas se leen completas sin JavaScript: los enlaces de descarga apuntan a `releases/latest` y la versión está escrita en el HTML. El JS solo añade: animación del esquema, detección del sistema operativo, lista viva de releases, versiones de la suite y visor de capturas.
3. **Por módulos.** Cada sección de cada página es un módulo con su bloque HTML, su hoja CSS y (si la necesita) su módulo JS, con el **mismo nombre**.
4. **Fiel a cada app.** Cada landing de producto usa los **colores de su logo**: Arka Backup, cian → azul (`--backup-*`); Arka Git, violeta (`--git-brand-*`) y sus carriles; Arka DB, ámbar → naranja → rojo (`--db-*`). La portada de la suite no cambia: mantiene su verde y azul.
5. **En español y en inglés**, con el mismo tono de los README: frases cortas, concretas, sin jerga de marketing. El español vive en la raíz; el inglés, en la misma ruta bajo `/en/` (ver §4.5).

---

## 2. Mapa del repositorio

```
public/                         ← static assets que sirve el Worker (no hay build)
  index.html                    Portada de la suite (Arka Backup + Arka Git + Arka DB).
  backup/index.html             Landing de Arka Backup (arka-dev.com/backup/).
  backup/manual/index.html      Manual de Arka Backup (arka-dev.com/backup/manual/).
  backup/site.webmanifest       Manifiesto de Arka Backup (sus iconos y color).
  git/index.html                Landing de Arka Git (arka-dev.com/git/).
  git/site.webmanifest          Manifiesto de Arka Git (sus iconos y color).
  git/manual/index.html         Manual de Arka Git (arka-dev.com/git/manual/).
  en/index.html                 Portada de la suite en inglés.
  en/backup/index.html          Landing de Arka Backup en inglés.
  en/backup/manual/index.html   Manual de Arka Backup en inglés.
  en/git/index.html             Landing de Arka Git en inglés.
  en/git/manual/index.html      Manual de Arka Git en inglés.
  en/db/index.html              Landing de Arka DB en inglés.
  en/db/manual/index.html       Manual de Arka DB en inglés.
  db/index.html                 Landing de Arka DB (arka-dev.com/db/).
  db/manual/index.html          Manual de Arka DB (arka-dev.com/db/manual/).
  db/site.webmanifest           Manifiesto de Arka DB (sus iconos y color).
  404.html                      Página de error (not_found_handling = "404-page").
  _headers                      Cabeceras HTTP: seguridad (CSP) y caché.
  .assetsignore                 Ficheros de public/ que no se suben.
  _redirects                    Atajos: /descargar, /backup, /git, /db, /github, /releases…
  robots.txt  sitemap.xml  site.webmanifest
  assets/
    brand/                      Iconos, favicons e imágenes OG de la suite, Backup, Git y DB.
    screenshots/                Capturas de Arka Backup (WebP, 1600 px).
    screenshots/git/            Capturas de Arka Git (WebP, 1600 px).
    screenshots/db/             Capturas de Arka DB (WebP, 1600 px).
  css/
    tokens.css                  Tokens de la suite y de cada producto. ÚNICO sitio con colores crudos.
    base.css                    Reset, tipografía, utilidades (.container, .sr-only, .mono…).
    components/                 Piezas reutilizables: buttons, cards, chips, window (marco de app).
    sections/                   Una hoja por módulo de las landings de producto.
    suite/home.css              Identidad y piezas propias de la portada de la suite.
    backup/backup.css           Identidad de Arka Backup (cian → azul de su logo).
    git/git.css                 Identidad y piezas propias de Arka Git.
    sections/tour.css           Recorrido compartido de los productos.
    git/perf.css                Benchmarks de Arka Git (#rendimiento).
    sections/manual.css         Manual (índice fijo, texto, notas y tablas) de los tres productos.
    db/db.css                   Identidad y piezas propias de Arka DB.
  js/
    nav-boot.js                 Arranca el nav por separado en las cuatro páginas.
    main.js                     Entrada de Arka Backup. Solo importa e inicia módulos.
    config.js                   Repositorio, versión de respaldo e instaladores de Arka Backup.
    modules/                    Comportamientos compartidos. Exportan `init(root)`.
    suite/main.js               Entrada de la portada de la suite.
    suite/config.js             Fuentes de versión de los tres productos.
    suite/versions.js           Actualiza versiones y enlaces desde GitHub.
    git/main.js                 Entrada de Arka Git.
    git/config.js               Repositorio, versión, instaladores y resúmenes (ES y EN) de Arka Git.
    modules/tour-deck.js        Recorrido por capítulos (Git y Backup): cámara, puntos y botón Siguiente.
    modules/tour.js             Recorrido de cámara de Arka DB: ventana fija, cambio de vista y data-focus.
    git/perf.js                 Selector de repo y barras de los benchmarks.
    modules/manual.js           Sección activa en el índice del manual y filtro.
    modules/i18n.js             Textos de los módulos JS según <html lang> (es / en).
    db/main.js                  Entrada de Arka DB.
    db/config.js                Repositorio, versión e instaladores de Arka DB.
wrangler.toml                   Worker con [assets] directory = "./public". NO usar pages_build_output_dir.
```

### 2.1 Módulos de Arka Backup (`/backup/`)

| Módulo (`data-module`) | HTML (`backup/index.html`) | CSS | JS |
|---|---|---|---|
| `nav` | `<header class="nav">` | `sections/nav.css` | `nav-boot.js` → `modules/nav.js` |
| `hero` | `#inicio` | `sections/hero.css` | `modules/platform.js` (CTA según SO) |
| `schematic` | dentro de `#inicio` | `sections/schematic.css` | `modules/schematic.js` |
| `tour` | `#como-funciona` | `sections/tour.css` | `modules/tour-deck.js` |
| `features` | `#funciones` | `sections/features.css` | — |
| `sources` | `#compatibilidad` | `sections/sources.css` | — |
| `gallery` | `#capturas` | `sections/gallery.css` | `modules/gallery.js` |
| `security` | `#seguridad` | `sections/security.css` | — |
| `download` | `#descargar` | `sections/download.css` | `modules/releases.js`, `modules/platform.js` |
| `footer` | `<footer>` | `sections/footer.css` | — |
| (transversal) | `[data-reveal]` | `base.css` | `modules/reveal.js` |
| (manual) | `backup/manual/index.html` | `sections/manual.css` | `modules/manual.js` |

### 2.2 Landing de Arka Git (`public/git/`)

`public/git/index.html` comparte `tokens.css`, `base.css`, `components/` y las hojas de `sections/` que reutiliza; su identidad (azul/violeta, franja de carriles) vive en `css/git/git.css`.

| Pieza | Fichero |
|---|---|
| HTML | `public/git/index.html` |
| Identidad / piezas propias | `public/css/git/git.css` |
| Entrada JS | `public/js/git/main.js` |
| Configuración (repo, versión, assets, resúmenes) | `public/js/git/config.js` |
| Capturas WebP | `public/assets/screenshots/git/` |
| Icono y OG | `public/assets/brand/arka-git-icon-*`, `og-git.jpg` |
| Recorrido (`tour`, `#recorrido`) | `css/sections/tour.css` · `js/modules/tour-deck.js` |
| Rendimiento (`perf`, `#rendimiento`) | `css/git/perf.css` · `js/git/perf.js` |
| Manual | `git/manual/index.html` · `css/sections/manual.css` · `js/modules/manual.js` |
| Inglés | `en/git/index.html` · `en/git/manual/index.html` |

**Referencia visual para los productos.** Usa Arka Git como modelo para Backup, DB y futuras aplicaciones. Comparte la cabecera de presentación (`.product-hero`), el recorrido y la galería agrupada por tareas (`.shots`). Conserva el color del logo, la ilustración y las capturas propias de cada aplicación. En la portada muestra todos los productos a la vez con enlaces directos.

**Recorrido (`tour`).** En Git cada capítulo tiene un botón (`[data-tour-tab]`) y una vista (`[data-tour-step]`) con su captura en el mismo orden. `js/modules/tour-deck.js` sincroniza el scroll, los puntos y el botón Siguiente, y lo comparten Git y Backup. La cámara usa `data-focus="x y zoom"`. Si la vista no cabe o se reduce el movimiento, se avanza con los controles. Sin JS se ven todos los capítulos. En Git la barra dibuja los carriles de ramas (`--lane-*`); en Backup (`.tour--route`) cada capítulo es un equipo (servidor, NAS, disco…) con su icono del sprite y la línea que los une es un cable de par trenzado con el cian → azul de `--backup-accent` y `--backup-accent-2`. DB mantiene la cámara con `js/modules/tour.js`, `[data-tour-layer]` y `data-focus`.

**Galería.** Agrupa las capturas relacionadas en `[data-shots]`. El selector de tema acompaña al visitante desde la galería. Usa `data-dark-src` solo cuando haya una captura real alternativa a la versión clara.

**Rendimiento (`perf`).** La tabla del HTML (rust-lang/rust) se lee sin JS; `perf.js` guarda los tres repos y dibuja las barras. Los datos salen de la tabla «Rendimiento» del README de Arka Git: al cambiar, actualiza `DATA` y la tabla en las dos páginas.

**Manual.** Una página por idioma, con índice fijo y un `<section id>` por tema. Cada afirmación sale del README o el CHANGELOG de Arka Git; al publicar una versión con cambios de uso, actualiza los dos idiomas a la vez.

Reutiliza `js/modules/nav.js`, `reveal.js`, `gallery.js`, `platform.js` y la fábrica `createReleases` de `releases.js`. Cada producto tiene su propia caché (`arka:releases` y `arka-git:releases`).

### 2.3 Landing de Arka DB (`public/db/`)

Misma estructura que Arka Git: reutiliza `tokens.css`, `base.css`, `components/` y las hojas de `sections/` (incluida `sources.css` para motores y hoja de ruta); su identidad vive en `css/db/db.css`.

| Pieza | Fichero |
|---|---|
| HTML | `public/db/index.html` |
| Identidad / piezas propias | `public/css/db/db.css` |
| Entrada JS | `public/js/db/main.js` |
| Configuración (repo, versión, assets, resúmenes) | `public/js/db/config.js` |
| Capturas WebP | `public/assets/screenshots/db/` |
| Icono y OG | `public/assets/brand/arka-db-icon-*`, `og-db.jpg` |
| Manual | `db/manual/index.html` · `css/sections/manual.css` · `js/modules/manual.js` |

Arka DB solo publica **versiones preliminares** (pre-release): `releases.js` usa la lista `/releases` y toma la primera; la portada (`js/suite/versions.js`) también lee `/releases?per_page=1` para Arka DB, porque `/releases/latest` no devuelve pre-releases. Caché propia: `arka-db:releases`. La web no promete el editor SQL ni la edición de datos hasta que existan.

### 2.4 Portada de la suite (`/`)

`public/index.html` presenta los tres productos y enlaza a `/backup/`, `/git/` y `/db/`. No descarga binarios directamente: lleva a la sección de descargas de cada producto. Su identidad (verde + azul) es propia de la suite y no sigue los colores de los logos de producto.

| Sección | HTML | CSS | JS |
|---|---|---|---|
| `nav` | `<header class="nav">` | `sections/nav.css` | `nav-boot.js` → `modules/nav.js` |
| `hero` | `#inicio` | `suite/home.css` | — |
| `products` | `#productos` | `suite/home.css` | `versions.js` (versiones) |
| `principles` | `#filosofia` | `suite/home.css` | — |
| `shared` | `.suite-shared` | `suite/home.css` | — |
| `download` | `#descargas` | `suite/home.css` | `versions.js` |
| `footer` | `<footer>` | `sections/footer.css` | — |
| (transversal) | `[data-reveal]` | `base.css` | `modules/reveal.js` |

`js/suite/versions.js` consulta la última release de cada repo (Arka DB: la primera de `/releases`), actualiza los `[data-suite-version]` y `[data-suite-release-link]`, y cachea el resultado 10 minutos. Si GitHub falla, quedan los valores estáticos del HTML.

**Añadir un módulo:** bloque `<section id="…" data-module="nombre">` en la página correspondiente → su hoja CSS enlazada en el `<head>` → si tiene comportamiento, `init(root)` y registro en el `main.js` de esa página. Actualiza la tabla de arriba.

### 2.5 Marcas e iconos

Cada producto tiene su icono; la portada usa el de la suite.

| Uso | Ficheros en `public/assets/brand/` | Manifiesto |
|---|---|---|
| Suite (`/`) | `icon-32.png`, `apple-touch-icon.png`, `icon-512.png`, `arka-suite-icon-256.webp` | `/site.webmanifest` |
| Arka Backup (`/backup/`) | `arka-icon-32.png`, `arka-apple-touch-icon.png`, `arka-icon-256.webp`, `arka-icon-512.png` | `/backup/site.webmanifest` |
| Arka Git (`/git/`) | `arka-git-icon-32.png`, `arka-git-apple-touch-icon.png`, `arka-git-icon-256.webp`, `arka-git-icon-512.png` | `/git/site.webmanifest` |
| Arka DB (`/db/`) | `arka-db-icon-32.png`, `arka-db-apple-touch-icon.png`, `arka-db-icon-256.webp`, `arka-db-icon-512.png` | `/db/site.webmanifest` |

El WebP de 256 px es el que se usa en la nav y las tarjetas; los PNG cubren favicon (32), `apple-touch` (180) y PWA (512). Las OG (`og-suite.jpg`, `og.jpg`, `og-git.jpg`, `og-db.jpg`) llevan el icono del producto correspondiente. Al cambiar una marca, parte de un PNG cuadrado (el cuadrado redondeado, sin halo), regenera 32/180/256/512 y actualiza la OG y el README.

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
- **Color de producto = color del logo.** Cada landing redefine `--accent`, `--line-active`, `--tint-ok`, `--hero-glow` y `--nav-progress` en su clase de `<body>` (`.page--backup`, `.page--git`, `.page--db`) a partir de sus tokens (`--backup-*`, `--git-brand-*`, `--db-*`), con variante clara en `prefers-color-scheme: light`. `--git-accent` y `--accent` de `:root` son de la portada: no los cambies para retocar un producto.
- Mobile-first; puntos de corte `640px`, `900px`, `1200px`. A 360 px de ancho no hay scroll horizontal.
- Prefijo por módulo (`.hero__title`, `.dl-card`) para que una hoja no pise a otra. BEM ligero.
- Animaciones con `transform`/`opacity`, y **todas** desactivadas o reducidas con `@media (prefers-reduced-motion: reduce)` (como hace la app: líneas fijas, sin partículas).
- Tema oscuro por defecto (como Arka); el tema claro sigue `prefers-color-scheme: light` con los tokens claros de la app.
- **Menú corto:** como mucho cuatro enlaces de primer nivel; el resto va en el submenú «Más» (`.nav__more`, botón + panel, cerrado con Escape o al pulsar fuera desde `nav.js`). En móvil y sin JS esos enlaces aparecen en la lista normal. Los enlaces no se parten (`white-space: nowrap`).
- **Header único:** las cuatro páginas usan el mismo marcado de nav: `nav__mark` (icono) + `nav__name` («Arka») + `nav__word` (suite / Backup / Git / DB). En los productos el menú empieza por `nav__suite` («← Suite Arka») y sigue con las secciones. Estilos solo en `sections/nav.css`.
- **Transición entre páginas:** `base.css` activa `@view-transition` (solo sin `reduce`); el nav, el icono y la etiqueta de producto llevan `view-transition-name` y se enlazan entre páginas. Cada página lleva `<link rel="expect" href="#inicio" blocking="render">`. La entrada escalonada del hero de producto vive en `sections/hero.css`.

### 4.3 JavaScript
- ES modules nativos, sin dependencias ni CDNs de scripts. Cada módulo exporta `init(root)` y no toca nada fuera de su `root`.
- Si un módulo falla, la página sigue funcionando (`main.js` aísla cada `init` en `try/catch`).
- El `nav` se arranca desde `nav-boot.js`, separado del `main.js` de cada página: aunque falle un módulo pesado, el menú móvil sigue funcionando.
- `releases.js` llama a `https://api.github.com/repos/josAlba/Arka/releases` (sin token; límite 60/h por IP), guarda la respuesta en `sessionStorage` 10 min y, si falla, deja intactos los enlaces estáticos. `createReleases` permite reutilizarlo con la configuración de Arka Git.
- `js/suite/versions.js` hace dos peticiones a `releases/latest` (Arka y Arka Git), actualiza solo las versiones/enlaces de la portada y cachea el resultado 10 minutos. Si una falla, esa versión se queda como está en el HTML.
- Nada de rastreadores ni analítica de terceros. Si algún día hace falta, Cloudflare Web Analytics y actualizar la CSP.

### 4.4 Contenido
- Al publicar una versión nueva de **Arka Backup**: actualiza `FALLBACK_VERSION` en `js/config.js`, la versión escrita en `backup/index.html` y `en/backup/index.html` (busca `data-version`), `RELEASE_SUMMARIES` y `RELEASE_SUMMARIES_EN` y, si hay funciones nuevas, las secciones `features`/`sources` a partir del CHANGELOG. Actualiza también las versiones estáticas de la portada (`index.html`, `data-suite-version="arka"`, también en `en/index.html`), que el JS refresca si GitHub responde. Y el manual (`backup/manual/index.html` y `en/backup/manual/index.html`): versión del `manual__meta` y los apartados afectados.
- Al publicar una versión nueva de **Arka DB**: actualiza `FALLBACK_VERSION` y `RELEASE_SUMMARIES` en `js/db/config.js`, la versión, los enlaces de descarga y las limitaciones conocidas de `db/index.html` y `en/db/index.html` (busca `data-version`), `RELEASE_SUMMARIES_EN`, funciones, motores y hoja de ruta a partir del README y el CHANGELOG de `josAlba/Arka-db`, y `data-suite-version="db"` en `index.html` y `en/index.html`. Actualiza también el manual (`db/manual/index.html` y `en/db/manual/index.html`): versión del `manual__meta`, motores y estado del proyecto.
- Al publicar una versión nueva de **Arka Git**: actualiza `FALLBACK_VERSION`, `RELEASE_SUMMARIES` y `RELEASE_SUMMARIES_EN` en `js/git/config.js`, la versión y los enlaces de descarga de `git/index.html` y `en/git/index.html` (busca `data-version`), el manual si cambia el uso, y las funciones/capturas a partir del README y el CHANGELOG de `josAlba/Arka-git`. Actualiza también `data-suite-version="git"` en `index.html` y `en/index.html`.
- Capturas nuevas: WebP, 1600 px de ancho, calidad ~82 (`cwebp -q 82 -resize 1600 0 in.png -o out.webp`), nombre igual que en el repo de Arka. Para Arka Git, guarda en `assets/screenshots/git/` las que vienen de `docs/images/`; para Arka DB, en `assets/screenshots/db/` las de `docs/screenshots/`.

### 4.5 Idiomas

- **Español en la raíz, inglés bajo `/en/`** con la misma ruta (`/git/` ↔ `/en/git/`). Son páginas estáticas: sin traducción por JS, para que se lean sin JS y las indexen bien.
- Cada página lleva `<html lang>`, `canonical` propio y `<link rel="alternate" hreflang="es|en|x-default">` apuntando a su pareja; `og:locale` y `og:locale:alternate`.
- El header lleva `.nav__lang` (código del otro idioma) y, para móvil, `.nav__menu-lang` dentro del menú. Los ids de sección se mantienen iguales en las dos versiones de una landing (los módulos JS dependen de ellos).
- Los textos que genera el JS salen de `js/modules/i18n.js` (`t`, `locale`), que lee `<html lang>`. Los resúmenes de versión de Arka Git están en `RELEASE_SUMMARIES` y `RELEASE_SUMMARIES_EN`.
- Al cambiar el texto de una página, cambia también su versión en inglés. Los resúmenes de versión tienen pareja en inglés: `RELEASE_SUMMARIES_EN` en `js/config.js`, `js/git/config.js` y `js/db/config.js`. En las páginas en inglés, los enlaces internos van a `/en/…`, y el JSON-LD lleva sus URL `/en/` e `inLanguage: "en"`.

---

## 5. Calidad (skills de frontend)

Antes de dar un cambio por terminado, revísalo con criterio de *frontend design* (por ejemplo, la skill **impeccable** que ya usa Arka, o equivalentes):

- **Accesibilidad:** contraste AA, foco visible (`:focus-visible`), navegable con teclado (el visor de capturas cierra con Escape y devuelve el foco), `aria-live` en datos que cambian (versión cargada).
- **Rendimiento:** Lighthouse ≥ 95 en las cuatro categorías; LCP < 2 s; imágenes WebP con dimensiones; fuentes con `display=swap` y `preconnect`; JS diferido (`type="module"`).
- **Diseño:** sin plantillas genéricas de landing (degradados morados, *glassmorphism* gratuito, iconos de stock, «revolucionario»). La protagonista es la app: su esquema, sus capturas y sus estados. En la portada, el degradado es solo la suma del verde de Arka y el azul de Arka Git.
- **Responsive:** prueba 360, 768, 1280 y 1920 px en `/`, `/backup/`, `/git/`, `/db/`, los tres manuales (`/backup/manual/`, `/git/manual/`, `/db/manual/`) y sus versiones `/en/`. El esquema de Arka Backup pasa a vertical por debajo de 900 px.
- **Sin errores en consola** y con la página entera usable con JavaScript desactivado.
- **Enlaces:** comprueba que los de Releases, CHANGELOG y GitHub responden.

---

## 6. Qué NO hacer

- No añadir un framework, bundler, `package.json` con dependencias de ejecución ni un paso de build: rompe el principio 1.
- No copiar texto ni funciones de memoria: todo sale de los README/CHANGELOG de Arka y Arka Git.
- No subir binarios, capturas en PNG sin optimizar ni ficheros > 1 MB a `public/`.
- No meter secretos (tokens de GitHub, de Cloudflare) en el repositorio.
