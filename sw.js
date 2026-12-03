const CACHE = 'reproductor-musica-v3';
const ARCHIVOS = ['index.html', 'manifest.json'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ARCHIVOS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    caches.match(e.request).then(res => res || fetch(e.request).then(net => {
      const copia = net.clone();
      caches.open(CACHE).then(c => c.put(e.request, copia));
      return net;
    }).catch(() => caches.match('index.html')))
  );
});
