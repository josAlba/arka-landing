// Lee las releases de GitHub y actualiza versión, enlaces de descarga, tamaños y la lista
// de versiones. Si la API falla, se quedan los enlaces estáticos del HTML (que ya funcionan).
// `createReleases` permite reutilizar el módulo con la configuración de cada producto.

import { RELEASES_API, ASSETS, RELEASE_SUMMARIES, CACHE_KEY, CACHE_TTL_MS, REPO_URL } from '../config.js';

const dateFmt = new Intl.DateTimeFormat('es-ES', { day: 'numeric', month: 'short', year: 'numeric' });
const formatSize = (bytes) => `${(bytes / 1024 / 1024).toLocaleString('es-ES', { maximumFractionDigits: 1 })} MB`;

export function createReleases({ releasesApi, assets, summaries, cacheKey, cacheTtlMs, repoUrl }) {
  function readCache() {
    try {
      const raw = sessionStorage.getItem(cacheKey);
      if (!raw) return null;
      const { at, data } = JSON.parse(raw);
      return Date.now() - at < cacheTtlMs ? data : null;
    } catch { return null; }
  }

  function writeCache(data) {
    try { sessionStorage.setItem(cacheKey, JSON.stringify({ at: Date.now(), data })); } catch { /* sin almacenamiento */ }
  }

  async function fetchReleases() {
    const cached = readCache();
    if (cached) return cached;
    if (document.readyState !== 'complete') {
      await new Promise(resolve => window.addEventListener('load', resolve, { once: true }));
    }
    const res = await fetch(releasesApi, { headers: { Accept: 'application/vnd.github+json' } });
    if (!res.ok) throw new Error(`GitHub API ${res.status}`);
    const json = await res.json();
    // Solo lo que usamos, para no llenar sessionStorage
    const data = json
      .filter((r) => !r.draft)
      .map((r) => ({
        tag: r.tag_name,
        url: r.html_url,
        date: r.published_at,
        prerelease: r.prerelease,
        assets: r.assets.map((a) => ({ name: a.name, url: a.browser_download_url, size: a.size })),
      }));
    writeCache(data);
    return data;
  }

  function applyLatest(root, latest) {
    document.querySelectorAll('[data-version]').forEach((el) => { el.textContent = latest.tag; });
    document.querySelectorAll('[data-release-link]').forEach((el) => { el.href = latest.url; });

    for (const [key, pattern] of Object.entries(assets)) {
      const asset = latest.assets.find((a) => pattern.test(a.name));
      const btn = root.querySelector(`[data-asset="${key}"]`);
      if (!asset || !btn) continue;
      btn.href = asset.url;
      const box = btn.closest('[data-asset-box]') || btn.closest('.dl-card');
      const name = box?.querySelector('[data-asset-name]');
      if (name) name.textContent = asset.name;
      const size = box?.querySelector('[data-asset-size]');
      if (size) size.textContent = formatSize(asset.size);
      const sha = latest.assets.find((a) => a.name === `${asset.name}.sha256`);
      const shaLink = box?.querySelector(`[data-asset-sha="${key}"]`);
      if (sha && shaLink) shaLink.href = sha.url;
    }
  }

  function renderList(root, releases, latest) {
    const list = root.querySelector('[data-releases-list]');
    if (!list) return;
    const items = releases.slice(0, 5).map((r) => {
      const li = document.createElement('li');
      const a = document.createElement('a');
      a.href = r.url;
      a.target = '_blank';
      a.rel = 'noopener';

      const tag = document.createElement('b');
      tag.className = 'mono';
      tag.textContent = r.tag;

      const summary = document.createElement('span');
      summary.textContent = summaries[r.tag] || 'Notas de la versión en GitHub';

      const time = document.createElement('time');
      time.dateTime = r.date;
      time.textContent = dateFmt.format(new Date(r.date));

      a.append(tag, summary);
      if (r === latest || r.prerelease) {
        const chip = document.createElement('span');
        chip.className = r === latest ? 'chip chip--ok' : 'chip chip--warn';
        chip.textContent = r === latest ? 'Última' : 'Preliminar';
        a.append(chip);
      }
      a.append(time);
      li.append(a);
      return li;
    });
    list.replaceChildren(...items);
  }

  return async function init(root) {
    const status = root.querySelector('[data-release-status]');
    try {
      const releases = await fetchReleases();
      const latest = releases.find((r) => !r.prerelease) || releases[0];
      if (!latest) return;
      applyLatest(root, latest);
      renderList(root, releases, latest);
      if (status) status.textContent = `Última versión: ${latest.tag}, publicada el ${dateFmt.format(new Date(latest.date))}.`;
      document.dispatchEvent(new CustomEvent('arka:release', { detail: latest }));
    } catch (err) {
      console.warn('[arka] releases sin conexión con GitHub; se usan los enlaces estáticos.', err);
      if (status) {
        status.innerHTML = '';
        const a = document.createElement('a');
        a.className = 'link';
        a.href = `${repoUrl}/releases`;
        a.target = '_blank';
        a.rel = 'noopener';
        a.textContent = 'Comprueba la última versión en GitHub';
        status.append(a, '.');
      }
    }
  };
}

export const init = createReleases({
  releasesApi: RELEASES_API,
  assets: ASSETS,
  summaries: RELEASE_SUMMARIES,
  cacheKey: CACHE_KEY,
  cacheTtlMs: CACHE_TTL_MS,
  repoUrl: REPO_URL,
});
