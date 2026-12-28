const CACHE = 'mf-e9e6a1c919', FILES = ["./","icon.svg","icon-192.png","assets/index-Dhc4y8IR.js","assets/index-CEfGSCG3.css","assets/karantina-hebrew-700-normal-CEZW-A6o.woff2","assets/noto-sans-hebrew-hebrew-wdth-normal-CEmB5Gxb.woff2","assets/noto-sans-hebrew-latin-ext-wdth-normal-c7amMK9u.woff2","assets/noto-sans-hebrew-latin-wdth-normal-C6F4cuMQ.woff2"]
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())))
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('mf-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())))
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url)
  if (e.request.method !== 'GET' || url.origin !== location.origin || url.pathname.startsWith('/__/')) return
  // Pages: newest version when the site answers, the saved one when offline or when the host is down or paused. Built files never change under the same name.
  if (e.request.mode === 'navigate') e.respondWith(fetch(e.request).then(r => { if (r.ok) { const copy = r.clone(); e.waitUntil(caches.open(CACHE).then(c => c.put('./', copy))); return r } return caches.match('./').then(saved => saved || r) }).catch(() => caches.match('./')))
  else e.respondWith(caches.match(e.request).then(r => r || fetch(e.request)))
})
