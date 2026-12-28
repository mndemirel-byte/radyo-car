// Araba Radyosu — arayüzü çevrimdışı açabilmek için basit önbellek.
// Önce ağdan dener (güncel sürüm gelsin), ağ yoksa önbellekten verir.
// Yalnızca bu sitenin kendi dosyalarına dokunur; radyo yayınları ve kanal dizini önbelleğe alınmaz.
const PREFIX = 'araba-radyosu-';
const CACHE = PREFIX + 'v1';
const FILES = ['./', 'index.html', 'manifest.webmanifest', 'icon-180.png', 'icon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});

// Önbellekler aynı alan adındaki tüm sitelerle ortaktır; yalnızca bu uygulamanın eski sürümlerini sil.
self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k.startsWith(PREFIX) && k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  e.respondWith(
    fetch(req)
      .then(res => {
        if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
        return res;
      })
      .catch(() => caches.match(req, { ignoreSearch: true }).then(r => r || caches.match('index.html')))
  );
});
