const C = 'kd-v3';
const A = [
  './',
  'index.html',
  'manifest.json',
  'icon.png',
  'https://cdnjs.cloudflare.com/ajax/libs/dexie/3.2.7/dexie.min.js',
  'https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js',
  'https://cdn.sheetjs.com/xlsx-0.20.3/package/dist/xlsx.full.min.js'
];

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(C).then(c => c.addAll(A).catch(() => {})).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(k => Promise.all(k.filter(x => x !== C).map(x => caches.delete(x)))).then(() => clients.claim())
  );
});

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    caches.match(e.request).then(r => {
      const n = fetch(e.request).then(res => {
        if (res && res.ok) caches.open(C).then(c => c.put(e.request, res.clone()));
        return res;
      }).catch(() => r);
      return r || n;
    })
  );
});
