// Zmień numer wersji przy każdej zmianie plików, żeby telefony pobrały nową.
const CACHE = 'zajecze-karty-v1';
const FILES = ['./', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png',
  ...['latin', 'latin-ext'].flatMap(s => [600, 800].map(w => `fonts/baloo-2-${s}-${w}-normal.woff2`))];

self.addEventListener('install', e =>
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));

self.addEventListener('activate', e =>
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k.startsWith('zajecze-karty-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim())));

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.open(CACHE)
    .then(c => c.match(e.request.mode === 'navigate' ? './' : e.request))
    .then(r => r || fetch(e.request)));
});
