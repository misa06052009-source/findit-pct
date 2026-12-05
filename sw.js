// Service worker: lets FindIt open as an installed app and show the last loaded page when offline.
// Data always comes from the network (never served stale); only the app shell and seed photos are cached.
const CACHE = 'findit-shell-e9cb52ce36';
const SHELL = ['./', './index.html', './app.js', './app.css', './config.js', './manifest.webmanifest', './pwa/icon-192.png'];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;          // API, auth, storage: always network
  if (url.pathname.includes('/photos/') || url.pathname.includes('/pwa/')) {
    e.respondWith(caches.match(e.request).then((hit) => hit || fetch(e.request).then((res) => { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(e.request, copy)); return res; })));
    return;
  }
  // App shell: network first, cached copy when offline.
  e.respondWith(fetch(e.request).then((res) => { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(e.request, copy)); return res; }).catch(() => caches.match(e.request).then((hit) => hit || caches.match('./index.html'))));
});
