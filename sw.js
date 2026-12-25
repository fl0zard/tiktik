// İnternet varsa güncel sürümü alır, yoksa kayıtlı kopyayı açar.
const CACHE = 'tiktik-6';
const FILES = ['./', 'manifest.webmanifest', 'icon-180.png', 'icon-192.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('tiktik-') && n !== CACHE).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const saved = await cache.match(e.request, { ignoreSearch: true });
    const net = fetch(e.request).then(r => { if (r.ok) cache.put(e.request.url.split('?')[0], r.clone()); return r; });
    if (!saved) return net;
    // Zayıf bağlantıda pencere beklemesin: 1,5 sn sonra kayıtlı kopya açılır.
    return Promise.race([net.catch(() => saved), new Promise(ok => setTimeout(ok, 1500, saved))]);
  })());
});
