// Basiacco-gotchi: always fetch the newest files from the server when online,
// fall back to the saved copy when offline. No version bump needed for updates.
const CACHE = 'basiacco';
const FILES = ['./', 'index.html', 'manifest.json', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png', 'smrcanje.mp3', 'segar.mp3', 'rutto.mp3', 'fiasche.mp3', 'crepar.mp3', 'imbriago.mp3', 'cika.mp3', 'kosilnica.mp3', 'zita.mp3', 'motovilc.mp3', 'traktor.mp3', 'pisada.mp3', 'curek.mp3', 'boss.mp3', 'cika2.mp3', 'w_d_rain.mp3', 'w_d_sun.mp3', 'w_p_rain.mp3', 'w_p_sun.mp3', 'ask.mp3', 'cagar.mp3', 'cagar2.mp3', 'ciao.mp3', 'conto.mp3', 'grazie.mp3', 'lavora.mp3', 'mama.mp3', 'mama2.mp3', 'matina.mp3', 'neto.mp3', 'notte.mp3', 'patente.mp3', 'straco.mp3', ];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin || req.headers.has('range') || req.url.endsWith('.mp4')) return;
  e.respondWith(
    fetch(req, { cache: 'no-cache' }).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
      return res;
    }).catch(() => caches.match(req, { ignoreSearch: true }).then(hit => hit || caches.match('index.html')))
  );
});
