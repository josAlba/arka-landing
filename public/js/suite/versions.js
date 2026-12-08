// Actualiza las versiones y los enlaces a las notas de cada producto.
// Si GitHub no responde, se quedan los valores estáticos del HTML.

import { SOURCES, CACHE_KEY, CACHE_TTL_MS } from './config.js';

function readCache() {
  try {
    const raw = sessionStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const { at, data } = JSON.parse(raw);
    return Date.now() - at < CACHE_TTL_MS ? data : null;
  } catch { return null; }
}

function writeCache(data) {
  try { sessionStorage.setItem(CACHE_KEY, JSON.stringify({ at: Date.now(), data })); } catch { /* sin almacenamiento */ }
}

async function fetchOne(source) {
  const res = await fetch(source.api, { headers: { Accept: 'application/vnd.github+json' } });
  if (!res.ok) throw new Error(`GitHub API ${res.status}`);
  const body = await res.json();
  const json = Array.isArray(body) ? body[0] : body; // la lista /releases (Arka DB) o /releases/latest
  if (!json) throw new Error('sin releases');
  return { key: source.key, tag: json.tag_name, url: json.html_url, date: json.published_at };
}

function apply(items) {
  for (const item of items) {
    document.querySelectorAll(`[data-suite-version="${item.key}"]`).forEach((el) => {
      el.textContent = item.tag;
    });
    document.querySelectorAll(`[data-suite-release-link="${item.key}"]`).forEach((el) => {
      el.href = item.url;
    });
  }
}

export async function init() {
  const cached = readCache();
  if (cached) {
    apply(cached);
    return;
  }

  const results = await Promise.allSettled(SOURCES.map(fetchOne));
  const items = results
    .filter((r) => r.status === 'fulfilled')
    .map((r) => r.value);
  if (!items.length) return;

  writeCache(items);
  apply(items);
}
