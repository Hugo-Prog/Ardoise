// Réseau d'abord, pour toujours avoir la dernière version ; copie locale si le réseau manque ou traîne.
const CACHE = 'ardoise-page', FICHIERS = ['./', 'manifest.webmanifest', 'icone-192.png', 'icone-512.png', 'icone-180.png'];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then(c => c.addAll(FICHIERS))); });
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return; // la base partagée ne passe pas par ici
  const cle = e.request.mode === 'navigate' ? './' : e.request;
  const reseau = fetch(url.href, { cache: 'no-cache' }).then(async r => { if (r.ok) (await caches.open(CACHE)).put(cle, r.clone()); return r; });
  e.waitUntil(reseau.catch(() => {}));
  e.respondWith((async () => {
    const garde = await caches.match(cle);
    if (!garde) return reseau;
    return Promise.race([reseau.catch(() => garde), new Promise(ok => setTimeout(() => ok(garde), 4000))]);
  })());
});
