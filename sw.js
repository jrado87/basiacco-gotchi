// Basiacco-gotchi offline cache. Bump VERSION when files change.
const VERSION = 'basiacco-v1';
const FILES = ['./', 'index.html', 'manifest.json', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png',   'ask.mp3',   'cagar.mp3',   'cagar2.mp3',   'ciao.mp3',   'conto.mp3',   'grazie.mp3',   'lavora.mp3',   'mama.mp3',   'mama2.mp3',   'matina.mp3',   'music.mp3',   'neto.mp3',   'notte.mp3',   'patente.mp3',   'straco.mp3', ];
self.addEventListener('install', e => { e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(hit => hit || fetch(e.request).then(res => {
    if (res.ok && new URL(e.request.url).origin === location.origin) { const copy = res.clone(); caches.open(VERSION).then(c => c.put(e.request, copy)); }
    return res;
  }).catch(() => caches.match('index.html'))));
});
