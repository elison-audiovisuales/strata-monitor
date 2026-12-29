/* Strata Monitor SW: network-first para la app (siempre actualizada),
   /metrics nunca se cachea (datos en vivo), fallback a caché sin red. */
const CACHE = 'strata-monitor-v3';
const SHELL = ['./', './index.html', './i18n.js', './manifest.webmanifest',
  './icon-192.png', './icon-512.png', './apple-touch-icon.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (u.pathname.endsWith('/metrics')) return; // red directa, sin caché
  e.respondWith(
    fetch(e.request).then(res => {
      const cl = res.clone();
      caches.open(CACHE).then(c => c.put(e.request, cl)).catch(() => {});
      return res;
    }).catch(() => caches.match(e.request).then(r => r || caches.match('./index.html')))
  );
});