// Service Worker untuk Riz.Net Official — Generated on 2026-06-10T05:32:55.089Z
const CACHE_NAME = 'riznet-v1781069575091';
const CORE_ASSETS = [
  "/",
  "/offline",
  "/favicon.ico",
  "/favicon-192x192.png",
  "/favicon-512x512.png",
  "/apple-touch-icon.png",
  "/icon.svg",
  "/og/default.jpg",
  "/fonts/Geist/webfonts/Geist-Regular.woff2",
  "/fonts/Geist/webfonts/Geist-Medium.woff2",
  "/fonts/GeistMono/webfonts/GeistMono-Regular.woff2"
];

self.addEventListener('install', (event) => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(CORE_ASSETS).catch((err) => {
        console.warn('Gagal caching beberapa aset:', err);
        // Lanjutkan meski ada yang gagal
        return Promise.resolve();
      });
    })
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          if (cacheName !== CACHE_NAME) {
            console.log('Menghapus cache lama:', cacheName);
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  const url = new URL(request.url);

  if (url.origin !== self.location.origin) {
    return;
  }

  if (
    request.destination === 'document' ||
    request.destination === 'image' ||
    request.destination === 'font' ||
    request.url.includes('/_next/static/') ||
    request.url.includes('/fonts/') ||
    request.url.endsWith('.png') ||
    request.url.endsWith('.jpg') ||
    request.url.endsWith('.svg') ||
    request.url.endsWith('.ico')
  ) {
    event.respondWith(
      caches.match(request).then((cached) => {
        return (
          cached ||
          fetch(request).then((response) => {
            if (response && response.status === 200 && response.type === 'basic') {
              const clone = response.clone();
              caches.open(CACHE_NAME).then((cache) => cache.put(request, clone));
            }
            return response;
          }).catch(() => {
            if (request.destination === 'document') {
              return caches.match('/offline');
            }
          })
        );
      })
    );
  } else {
    event.respondWith(
      fetch(request).catch(() => {
        if (request.destination === 'document') {
          return caches.match('/offline');
        }
      })
    );
  }
});