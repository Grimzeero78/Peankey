/* Peankey service worker — offline shell only, NEVER a JS/CSS cache.
   v7 (27 Dec 2026): Leaflet + the in-app Explore map removed — the app now uses
   Google Maps share-link pins + a static tile card (see js/maps.js), so the
   vendor leaflet files and views-map.js left the shell.
   v6 (27 Dec 2026): the v5 worker opportunistically cached every subresource and
   a truncated (partial-download) i18n.js got served from cache — the app then
   booted with `t is not defined` and painted a WHITE BLANK page for the user.
   Rules now:
   1. Precache the full shell + ALL app files at install (complete responses only,
      per-file catch so one failure can never abort the whole install).
   2. The fetch handler answers ONLY navigation requests (the HTML shell):
      network first, cached shell offline. Every JS/CSS/img/api request passes
      through untouched — the browser + Cloudflare edge handle those, so a bad
      or half-downloaded file can never be pinned in a cache and replayed.
   3. Bumping CACHE wipes every older cache on activate, so existing visitors
      self-heal on their next visit. */
const CACHE = 'peankey-v11';
const SHELL = [
  '/',
  '/styles.css',
  '/manifest.webmanifest',
  '/icons/icon-192.png',
  '/icons/icon-512.png',
  '/js/world.js',
  '/js/i18n.js',
  '/js/api.js',
  '/js/ui.js',
  '/js/maps.js',
  '/js/views-home.js',
  '/js/views-listing.js',
  '/js/views-auth.js',
  '/js/views-create.js',
  '/js/views-chat.js',
  '/js/views-landlord.js',
  '/js/views-admin.js',
  '/js/app.js',
];

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE).then(c =>
      // per-file catch: one missing/failed file must not abort the whole install
      Promise.all(SHELL.map(u => c.add(u).catch(() => {})))
    ).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  // only same-origin GET page navigations ever hit the cache — everything else
  // (scripts, styles, images, /api, cross-origin) goes to the network untouched
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  if (e.request.mode !== 'navigate') return;
  e.respondWith(
    fetch(e.request)
      .then(r => r)
      .catch(() => caches.match('/'))
  );
});
