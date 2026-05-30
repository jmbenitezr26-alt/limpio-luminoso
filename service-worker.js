const CACHE_NAME = 'limpio-luminoso-v1';
const ASSETS = [
  './',
  './index.html',
  './logo.png',
  './chanclas1.avif',
  './bermuda.png',
  './bermuda2.png',
  './bermuda3.png',
  './bermuda4.png',
  './bermuda5.png',
  './bermuda6.png',
  './camiseta.png'
];

// Instalar y cachear archivos
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(ASSETS))
  );
  self.skipWaiting();
});

// Limpiar caches viejos
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))
    )
  );
  self.clients.claim();
});

// Servir desde cache, si falla ir a red
self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request).then(cached => {
      return cached || fetch(event.request).catch(() => caches.match('./index.html'));
    })
  );
});
