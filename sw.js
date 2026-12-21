// Dessin Animé Studio — cache de l'application uniquement (jamais les appels API ni les images générées)
const CACHE = 'dessin-anime-v53';
const SHELL = ['./', 'index.html', 'manifest.json', 'icon.svg', 'icon-192.png', 'icon-512.png',
  // petites bibliothèques locales : PDF, export MP4 et police du texte animé disponibles hors connexion
  'vendor/jspdf/jspdf.umd.min.js', 'vendor/mp4-muxer/mp4-muxer.js', 'vendor/baloo2/baloo-2-latin-800-normal.woff2'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL))); self.skipWaiting(); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))));
  self.clients.claim();
});
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  // réseau d'abord (mises à jour immédiates), cache en secours hors connexion
  e.respondWith(fetch(e.request).then(r => { const cp = r.clone(); caches.open(CACHE).then(c => c.put(e.request, cp)); return r; })
    .catch(() => caches.match(e.request).then(r => r || caches.match('index.html'))));
});
