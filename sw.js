// Guarda una copia del examen para que la página vuelva a abrir aunque se caiga el internet.
const C = 'spt-final-gh-v1';
self.addEventListener('install', e => { e.waitUntil(caches.open(C).then(c => c.addAll(['./'])).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return; // los envíos a la planilla no se tocan
  e.respondWith(fetch(r).then(res => { if (res.ok) { const k = res.clone(); caches.open(C).then(c => c.put(r, k)); } return res; })
    .catch(() => caches.match(r, { ignoreSearch: true }).then(m => m || caches.match('./'))));
});
