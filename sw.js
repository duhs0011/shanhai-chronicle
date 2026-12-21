'use strict';

const scope = self.registration.scope;
const cacheName = 'shanhai-map-v1:' + scope;
const pages = new Set(['', 'index.html', 'china/', 'china/index.html']);
const scripts = /^china\/(?:map-tools|chronicles)\.js\?v=([a-f0-9]{16})$/;
const eventsHeader = 'X-Shanhai-Inline-Events';
const indexHeader = 'X-Shanhai-Story-Index';
const reloadBudget = 1200;
const loading = new Map();
const updates = new Map();

function relative(url) {
  return url?.startsWith(scope) ? url.slice(scope.length).split('#', 1)[0] : null;
}

function valid(response, type) {
  return response.status === 200 && !response.redirected && type.test(response.headers.get('content-type'));
}

// GitHub Pages may return a different revision for a versioned query string.
// Check the same digest as version-assets.cjs before committing either file.
async function loadScript(cache, path, mode) {
  const url = scope + path;
  const hit = mode !== 'reload' && await cache.match(url).catch(() => null);
  if (hit) return {response:hit, saved:true};
  if (!loading.has(url)) {
    const response = fetch(url, {cache:mode});
    const saved = response.then(async file => {
      if (!valid(file, /^(?:application|text)\/javascript\b/i)) return false;
      const digest = await crypto.subtle.digest('SHA-256', await file.clone().arrayBuffer());
      const hash = Array.from(new Uint8Array(digest, 0, 8), n => n.toString(16).padStart(2,'0')).join('');
      if (hash !== scripts.exec(path)[1]) return false;
      await cache.put(url, file.clone());
      return true;
    }).finally(() => loading.delete(url));
    loading.set(url, {response, saved});
  }
  return loading.get(url);
}

async function inspectPage(response) {
  if (!valid(response, /^text\/html\b/i)) return;
  const copy = response.clone();
  const text = await copy.clone().text();
  if (!text.includes('atlas-first-map') || !text.includes('atlas-timeline-ready') || !/<\/html>\s*$/i.test(text)) return;
  const script = text.match(/['"](map-tools\.js\?v=[a-f0-9]{16})['"]/);
  if (!script) return;
  const paths = ['china/' + script[1]];
  if (/\bconst\s+storyIndexURL\b/.test(text)) {
    const index = text.match(/\bconst\s+storyIndexURL\s*=\s*(['"])(chronicles\.js\?v=[a-f0-9]{16})\1\s*;/);
    if (!index || !text.includes('atlas-events-ready')) return;
    paths.push('china/' + index[2]);
  }
  // Tag only the cached copy. Future navigations can identify pre-upgrade
  // entries without having to read the entire cached HTML before painting.
  const page = new Response(copy.body, copy);
  if (text.includes('atlas-events-ready')) page.headers.set(eventsHeader, '1');
  else page.headers.delete(eventsHeader);
  page.headers.set(indexHeader, paths[1] || 'inline');
  return {page, paths};
}

async function savePage(cache, url, checked, mode, update) {
  if (!checked) return;
  const saved = await Promise.all(checked.paths.map(async path => {
    const task = await loadScript(cache, path, mode);
    return task.saved;
  }));
  // An older background fetch must not roll back a newer explicit reload.
  if (saved.every(Boolean) && updates.get(url) === update) await cache.put(url, checked.page);
}

async function warmIndex(cache, hit) {
  // The previous worker could mark an external-index page ready after saving
  // only map-tools. Repair that entry even when the page itself is a hit.
  let path = hit.headers.get(indexHeader);
  if (!path) path = (await inspectPage(hit))?.paths[1];
  if (!scripts.test(path)) return;
  const task = await loadScript(cache, path, 'force-cache');
  return task.saved;
}

async function preferFresh(checked, fresh, hit) {
  // Headers alone do not mean the document has arrived. Limit the wait for
  // a complete page, without cancelling its background download or validation.
  let timer;
  const timeout = new Promise(resolve => { timer = setTimeout(() => resolve(hit), reloadBudget); });
  try {
    return await Promise.race([checked.then(page => page ? fresh : hit, () => hit), timeout]);
  } finally {
    clearTimeout(timer);
  }
}

async function serve(request, path, warm = false) {
  const cache = await caches.open(cacheName).catch(() => null);
  if (!cache) return warm ? {} : {response:fetch(request)};
  const reload = ['reload', 'no-cache'].includes(request.cache);
  const mode = warm ? 'force-cache' : reload ? 'reload' : 'no-cache';
  if (!pages.has(path)) return loadScript(cache, path, mode);
  const url = scope + path;
  const hit = await cache.match(url).catch(() => null);
  const current = hit?.headers.get(eventsHeader) === '1';
  if (warm && current) return {saved:warmIndex(cache, hit)};
  if (warm && updates.has(url)) return {};
  const pageMode = warm && hit ? 'no-cache' : mode;
  const fresh = fetch(request, {cache:pageMode});
  updates.set(url, fresh);
  const checked = fresh.then(inspectPage).then(result =>
    current && !result?.page.headers.has(eventsHeader) ? undefined : result);
  const saved = checked.then(page => savePage(cache, url, page, pageMode, fresh))
    .finally(() => { if (updates.get(url) === fresh) updates.delete(url); });
  const response = !hit || warm ? fresh : current && !reload ? hit : preferFresh(checked, fresh, hit);
  return {response, saved};
}

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || request.cache === 'no-store' || request.headers.has('range')) return;
  const path = relative(request.url);
  const page = request.mode === 'navigate' && pages.has(path);
  if (!page && !(request.destination === 'script' && scripts.test(path))) return;
  const work = serve(request, path);
  event.waitUntil(work.then(task => task.saved).catch(() => {}));
  // A script fetch can be shared by an open page and a background update.
  event.respondWith(work.then(task => task.response).then(file => page ? file : file.clone()));
});

// On first install this page loaded before the worker could handle its navigation.
self.addEventListener('message', event => {
  if (event.data !== 'warm' || event.source?.type !== 'window') return;
  const path = relative(event.source.url);
  if (pages.has(path)) event.waitUntil(serve(scope + path, path, true).then(task => task.saved).catch(() => {}));
});
