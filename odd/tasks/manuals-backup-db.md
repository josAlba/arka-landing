# Manuals for Arka Backup and Arka DB

Feature: manuals (`/backup/manual/`, `/db/manual/` + English pairs), mirroring `/git/manual/`.
Branch: `feat/manuals-backup-db`. Sources of truth: README + CHANGELOG of `josAlba/Arka` (0.4.2) and `josAlba/Arka-db` (0.7.1).

## Specs

- **S1** (user, verbatim): «Revisa el proyecto, hay que crear el manual al resto de proyectos arka backup y arka db».
- **S2** New routes exist and are reachable, in both languages, with the same path under `/en/`: `public/backup/manual/index.html`, `public/en/backup/manual/index.html`, `public/db/manual/index.html`, `public/en/db/manual/index.html`. Each page carries `<html lang>`, its own `canonical`, `hreflang` `es`/`en`/`x-default` to its pair, `og:locale` (+ `og:locale:alternate` where the ES page has one), and the product's icon/manifest/OG image.
- **S3** Each manual reproduces the Arka Git manual structure exactly: skip link, product nav (`nav__suite` «← Suite Arka», product link, two top-level chapters, the rest inside the submenu, language switch), `manual__crumbs` (Suite Arka / product / Manual), `h1` + `manual__lead` + `manual__meta` naming the version and linking the upstream README and CHANGELOG, `manual__layout` with `details.manual__toc` (search input `[data-manual-filter]`, nested `ol`, `[data-manual-empty]`) and `article.manual__body`, then `aside.manual__next` and the product footer. `data-module="manual"` on `<main>`, `data-module="nav"` on the header.
- **S4** Content comes only from the upstream README and CHANGELOG; the web never promises a feature that is not there (AGENTS.md §1). Version written in the page and in the meta line: **Arka Backup 0.4.2** · **Arka DB 0.7.1**. Arka DB keeps its pre-release status visible (AGENTS.md §2.3). Where the README offers a section a manual lacks (motors, roadmap, project status), the manual states the same limits without inventing.
- **S5** The manual stylesheet and module become shared instead of git-only: `public/css/sections/manual.css` and `public/js/modules/manual.js` (AGENTS.md §2 naming: shared sections CSS, shared `init(root)` module). `/git/manual/` and `/en/git/manual/` link the new paths; no product-specific colour inside them (brand comes from `.page--backup` / `.page--db` / `.page--git`).
- **S6** Each product landing (`/backup/`, `/en/backup/`, `/db/`, `/en/db/`) links its manual from the nav submenu «Más» (top level stays at four links, AGENTS.md §4.2 «Menú corto») and from the footer; the link keeps the reader's language (`/en/...` on English pages).
- **S7** Routes are declared everywhere the git manual is declared today: `public/_redirects` (`/manual` and `/<product>-manual` → the manual, 301), `public/sitemap.xml` (4 new URLs with `hreflang` pairs where the sibling entries have them), `AGENTS.md` (§1 route list, §2 repository map, §2.2/§2.3 module tables) and `README.md`.
- **S8** Quality gates for every new page: readable with JavaScript disabled, no inline styles or `onclick`, every image with `width`/`height`/`alt`/`loading="lazy"`, `aria-labelledby` on sections, no horizontal scroll at 360 px, imports of the same CSS stack as the git manual (`tokens`, `base`, `components/buttons`, `components/cards`, `sections/nav`, `sections/footer`, product CSS, shared manual CSS) and `nav-boot.js` + shared manual module.
- **S9** Every screenshot embedded exists in `public/assets/screenshots/` (Backup) or `public/assets/screenshots/db/` (DB); nothing is referenced that is not in the repository.

## Tasks

- T1 — Branch, move the manual CSS/JS to shared paths, repoint `/git/manual/` (ES+EN). S5. **Commit:** `d9e312d`.
- T2 — Arka Backup manual ES+EN: `public/backup/manual/index.html`, `public/en/backup/manual/index.html`. S2, S3, S4, S8, S9. **Commit:** `1eab77c` (slice boundary, 1228 lines).
- T3 — Arka DB manual ES+EN: `public/db/manual/index.html`, `public/en/db/manual/index.html`. S2, S3, S4, S8, S9. **Commit:** `5d17f01`.
- T4 — Integration: nav + footer links on the four product landings, `_redirects`, `sitemap.xml`, `AGENTS.md`, `README.md`. S6, S7. **Commit:** `b4c81dc` (slice boundary).
- T5 — Verification (serve, browser, JS-off, 360 px, links) and work-unit commits. S8. Evidence in the Log below.

## Log

- **L1** (user, verbatim): «Revisa el proyecto, hay que crear el manual al resto de proyectos arka backup y arka db».
- **L2** Exploration: the Arka Git manual is the model; `css/git/manual.css` and `js/git/manual.js` are product-agnostic (generic `.manual__*`, brand from body class), so they move to shared paths (S5). Neither sibling clone existed locally; both were cloned read-only into `/tmp/arka-manual-src` (`Arka`, `Arka-db`). Versions: Arka 0.4.2 (Cargo.toml, CHANGELOG), Arka-db 0.7.1 (Cargo.toml, CHANGELOG).
- **L3** Decision (agent, technical): manual lives in the «Más» submenu of the product landings instead of a fifth top-level link, to respect the four-link menu rule.
- **L4** The configured writer (`gentle-ai-worker`) failed twice with a clean provider quota error and no writes; no retry against the same limit, so the parent implemented T2-T4 inline. The manual pages were then checked with a script (anchors, duplicate ids, local files, image attributes, one `h1` per page, `aria-labelledby` on every section) and in the running browser (`python3 -m http.server 8788`): the filter unhides (module runs), the TOC collapses below 1000 px, the product accent comes from the body class, `scrollWidth == clientWidth` at 377 CSS px, screenshots return 200 and lazy-load on scroll.
- **L5** Delivery shape: four work-unit commits on `feat/manuals-backup-db`, slice boundaries recorded above; push and PR remain the user's decision.
