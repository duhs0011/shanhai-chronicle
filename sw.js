'use strict';

const scope = self.registration.scope;
const cacheName = 'shanhai-map-v1:' + scope;
const pages = new Set(['', 'index.html', 'china/', 'china/index.html']);
const tools = /^china\/map-tools\.js\?v=([a-f0-9]{16})$/;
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
async function loadTools(cache, path, mode) {
  const url = scope + path;
  const hit = mode !== 'reload' && await cache.match(url).catch(() => null);
  if (hit) return {response:hit, saved:true};
  if (!loading.has(url)) {
    const response = fetch(url, {cache:mode});
    const saved = response.then(async file => {
      if (!valid(file, /^(?:application|text)\/javascript\b/i)) return false;
      const digest = await crypto.subtle.digest('SHA-256', await file.clone().arrayBuffer());
      const hash = Array.from(new Uint8Array(digest, 0, 8), n => n.toString(16).padStart(2,'0')).join('');
      if (hash !== tools.exec(path)[1]) return false;
      await cache.put(url, file.clone());
      return true;
    }).finally(() => loading.delete(url));
    loading.set(url, {response, saved});
  }
  return loading.get(url);
}

async function savePage(cache, url, response, mode, update) {
  if (!valid(response, /^text\/html\b/i)) return;
  const copy = response.clone();
  const text = await copy.clone().text();
  if (!text.includes('atlas-first-map') || !text.includes('atlas-timeline-ready') || !/<\/html>\s*$/i.test(text)) return;
  const script = text.match(/['"](map-tools\.js\?v=[a-f0-9]{16})['"]/);
  if (!script) return;
  const {saved} = await loadTools(cache, 'china/' + script[1], mode);
  // An older background fetch must not roll back a newer explicit reload.
  if (await saved && updates.get(url) === update) await cache.put(url, copy);
}

async function serve(request, path, warm = false) {
  const cache = await caches.open(cacheName).catch(() => null);
  if (!cache) return warm ? {} : {response:fetch(request)};
  const reload = ['reload', 'no-cache'].includes(request.cache);
  const mode = warm ? 'force-cache' : reload ? 'reload' : 'no-cache';
  if (!pages.has(path)) return loadTools(cache, path, mode);
  const url = scope + path;
  const hit = await cache.match(url).catch(() => null);
  if (warm && (hit || updates.has(url))) return {};
  const fresh = fetch(request, {cache:mode});
  updates.set(url, fresh);
  const saved = fresh.then(response => savePage(cache, url, response, mode, fresh))
    .finally(() => { if (updates.get(url) === fresh) updates.delete(url); });
  const response = !hit ? fresh : reload ? fresh.catch(() => hit) : hit;
  return {response, saved};
}

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || request.cache === 'no-store' || request.headers.has('range')) return;
  const path = relative(request.url);
  const page = request.mode === 'navigate' && pages.has(path);
  if (!page && !(request.destination === 'script' && tools.test(path))) return;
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
