self.addEventListener('install', (e) => {
  e.waitUntil(caches.open('market-tracker-pro-v1').then(cache => cache.addAll([
    './',
    './index.html',
    './manifest.webmanifest'
  ])));
});
self.addEventListener('fetch', (e) => {
  e.respondWith(
    caches.match(e.request).then(resp => resp || fetch(e.request).then(res => {
      const copy = res.clone();
      if (e.request.method === 'GET' && res.ok) {
        caches.open('market-tracker-pro-v1').then(cache => cache.put(e.request, copy));
      }
      return res;
    }).catch(() => resp))
  );
});
