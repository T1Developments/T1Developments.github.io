/* Work Out Log service worker — offline support that still takes updates.

   The page and its script are fetched from the network first, so a new
   version published to the web reaches phones that already have the app
   installed. The cached copy is only used when there's no connection.
   Icons and the manifest rarely change, so those are served from cache. */

const CACHE = 'workoutlog-v3';
const ASSETS = ['./', './index.html', './exercise-library.js', './config.js', './sync.js',
                './manifest.webmanifest', './icon-180.png', './icon-192.png', './icon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(
    keys.filter(k => k !== CACHE).map(k => caches.delete(k))
  )).then(() => self.clients.claim()));
});

function isAppCode(url) {
  return url.pathname.endsWith('/') ||
         url.pathname.endsWith('index.html') ||
         url.pathname.endsWith('exercise-library.js') ||
         url.pathname.endsWith('config.js') ||
         url.pathname.endsWith('sync.js');
}

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  if (url.origin !== self.location.origin) return;

  if (e.request.mode === 'navigate' || isAppCode(url)) {
    // Network first — so updates actually arrive.
    e.respondWith(
      fetch(e.request).then(res => {
        const copy = res.clone();
        caches.open(CACHE).then(c => c.put(e.request, copy)).catch(() => {});
        return res;
      }).catch(() => caches.match(e.request).then(hit => hit || caches.match('./index.html')))
    );
    return;
  }

  // Everything else (icons, manifest) — cache first.
  e.respondWith(
    caches.match(e.request).then(hit => hit || fetch(e.request).then(res => {
      const copy = res.clone();
      caches.open(CACHE).then(c => c.put(e.request, copy)).catch(() => {});
      return res;
    }))
  );
});
