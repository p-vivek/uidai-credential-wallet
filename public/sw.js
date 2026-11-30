/* UIDAI Credential Wallet - full offline Service Worker */
const SHELL_CACHE = 'credential-wallet-shell-v2';
const ASSET_CACHE = 'credential-wallet-assets-v2';
const API_CACHE = 'credential-api-v2';
const BASE_PATH = new URL(self.registration.scope).pathname;
const API_PATH = `${BASE_PATH}api/credentials`;
const SHELL_URLS = [BASE_PATH, `${BASE_PATH}index.html`];

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(SHELL_CACHE);
    // Cache the app shell so navigation can work offline after the first visit.
    for (const url of SHELL_URLS) {
      try { await cache.add(url); } catch (error) {
        console.warn('[SW] Could not precache shell URL:', url, error);
      }
    }
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keep = new Set([SHELL_CACHE, ASSET_CACHE, API_CACHE]);
    const cacheNames = await caches.keys();
    await Promise.all(cacheNames.map((name) => keep.has(name) ? Promise.resolve() : caches.delete(name)));
    await self.clients.claim();
  })());
});

async function cacheSuccessfulResponse(cacheName, request, response) {
  if (response && response.ok && response.type !== 'opaque') {
    const cache = await caches.open(cacheName);
    await cache.put(request, response.clone());
  }
  return response;
}

async function networkFirst(request, cacheName, fallbackRequest = request) {
  try {
    const response = await fetch(request);
    return await cacheSuccessfulResponse(cacheName, request, response);
  } catch (error) {
    const cache = await caches.open(cacheName);
    const cached = await cache.match(request) || await cache.match(fallbackRequest, { ignoreSearch: true });
    if (cached) return cached;
    throw error;
  }
}

async function cacheFirst(request, cacheName) {
  const cache = await caches.open(cacheName);
  const cached = await cache.match(request);
  if (cached) return cached;
  const response = await fetch(request);
  return cacheSuccessfulResponse(cacheName, request, response);
}

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  // Credentials API: latest online response, cached response when offline.
  if (url.pathname === API_PATH) {
    event.respondWith((async () => {
      try {
        return await networkFirst(request, API_CACHE, new Request(API_PATH));
      } catch (error) {
        return new Response(JSON.stringify({
          message: 'Offline and no cached credentials are available.'
        }), {
          status: 503,
          headers: { 'Content-Type': 'application/json' }
        });
      }
    })());
    return;
  }

  // App navigation: try the network, then return cached app shell offline.
  if (request.mode === 'navigate') {
    event.respondWith((async () => {
      try {
        const response = await fetch(request);
        if (response.ok) {
          const cache = await caches.open(SHELL_CACHE);
          await Promise.all(SHELL_URLS.map((url) => cache.put(url, response.clone())));
        }
        return response;
      } catch (error) {
        const cache = await caches.open(SHELL_CACHE);
        return await cache.match(SHELL_URLS[0]) || await cache.match(SHELL_URLS[1]) ||
          new Response('App shell is not cached yet. Open the app online once, then retry offline.', {
            status: 503,
            headers: { 'Content-Type': 'text/plain' }
          });
      }
    })());
    return;
  }

  // Vite-built JS, CSS, fonts, and images: cache-first for offline availability.
  // Do not cache the Service Worker script itself.
  if (url.pathname === `${BASE_PATH}sw.js`) return;
  event.respondWith(cacheFirst(request, ASSET_CACHE).catch(() => new Response('Asset unavailable offline', { status: 503 })));
});
