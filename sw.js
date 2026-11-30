// Bei jeder Änderung an App-Dateien diese Version erhöhen.
const CACHE_VERSION = 'putzfreunde-v1';
const DATEIEN = [
  './',
  './index.html',
  './style.css',
  './config.js',
  './app.js',
  './grafik.js',
  './audio.js',
  './signal.js',
  './store.js',
  './manifest.webmanifest',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/maskable-512.png',
];
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE_VERSION).then(cache => cache.addAll(DATEIEN)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith('putzfreunde-') && k !== CACHE_VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', event => {
  const url = new URL(event.request.url);
  if (event.request.method !== 'GET' || url.origin !== self.location.origin || !url.href.startsWith(self.registration.scope)) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE_VERSION);
    // Schnellmodus und andere Navigationsparameter brauchen denselben Offline-Einstieg.
    const key = event.request.mode === 'navigate' ? new URL('./index.html', self.registration.scope).href : event.request;
    const cached = await cache.match(key);
    if (cached) return cached;
    return fetch(event.request);
  })());
});
