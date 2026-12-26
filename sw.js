/* Dastur fayllarini telefonda saqlaydi, shuning uchun u internetsiz ochiladi. Yozuvlarga tegmaydi. */
const V = 'zavod-ace14aa81bed', FILES = ['./', 'index.html', 'manifest.webmanifest', 'belgi-180.png', 'belgi-192.png', 'belgi-512.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(V).then(c => Promise.all(FILES.map(f => fetch(f, { cache: 'reload' }).then(r => { if (!r.ok) throw Error(f); return c.put(f, r); }))))));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('zavod-') && x !== V).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('message', e => { if (e.data === 'yangila') self.skipWaiting(); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(caches.open(V).then(c => c.match(e.request, { ignoreSearch: true }).then(r => r || (e.request.mode === 'navigate' ? c.match('index.html') : null) || fetch(e.request))));
});
