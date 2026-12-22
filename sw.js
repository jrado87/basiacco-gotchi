// Basiacco-gotchi: always fetch the newest files from the server when online,
// fall back to the saved copy when offline. No version bump needed for updates.
const CACHE = 'basiacco';
const FILES = ['./', 'index.html', 'manifest.json', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png', 'smrcanje.mp3', 'segar.mp3', 'rutto.mp3', 'fiasche.mp3', 'glas_crepar.wav', 'glas_imbriago.wav', 'glas_cika.wav', 'kosilnica.mp3', 'glas_zita.wav', 'glas_motovilc.wav', 'traktor.mp3', 'glas_pisada.wav', 'curek.mp3', 'glas_boss.wav', 'glas_cika2.wav', 'glas_w_d_rain.wav', 'glas_w_d_sun.wav', 'glas_w_p_rain.wav', 'glas_w_p_sun.wav', 'ask.mp3', 'cagar.mp3', 'cagar2.mp3', 'glas_ciao.wav', 'conto.mp3', 'glas_grazie.wav', 'glas_lavora.wav', 'mama.mp3', 'mama2.mp3', 'glas_matina.wav', 'glas_neto.wav', 'glas_notte.wav', 'glas_patente.wav', 'glas_straco.wav', 'glas_combini.wav', 'glas_kamion.wav', 'glas_segar.wav', 'glas_fiasche.wav'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => Promise.allSettled(FILES.map(f => c.add(f)))).then(() => self.skipWaiting())); });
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
