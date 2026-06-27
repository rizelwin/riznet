/**
 * Service Worker - Riz.Net Official
 * Version: 0.6.4
 * Generated: 2026-06-27T19:58:00.912Z
 * 
 * Caching Strategies:
 * - Cache-first: Static assets (images, fonts, CSS, JS)
 * - Network-first: API calls, dynamic content
 * - Stale-while-revalidate: Data that changes occasionally
 */

const CACHE_VERSION = '0.6.4';
const CACHE_NAME = `riznet-v${CACHE_VERSION}`;
const RUNTIME_CACHE = 'riznet-runtime';

const CORE_ASSETS = [
  "/",
  "/offline",
  "/favicon.ico",
  "/favicon-192x192.png",
  "/favicon-512x512.png",
  "/apple-touch-icon.png",
  "/icon.svg",
  "/og/default.jpg",
  "/fonts/Geist/webfonts/Geist-Black.woff2",
  "/fonts/Geist/webfonts/Geist-BlackItalic.woff2",
  "/fonts/Geist/webfonts/Geist-Bold.woff2",
  "/fonts/Geist/webfonts/Geist-BoldItalic.woff2",
  "/fonts/Geist/webfonts/Geist-ExtraBold.woff2",
  "/fonts/Geist/webfonts/Geist-ExtraBoldItalic.woff2",
  "/fonts/Geist/webfonts/Geist-ExtraLight.woff2",
  "/fonts/Geist/webfonts/Geist-ExtraLightItalic.woff2",
  "/fonts/Geist/webfonts/Geist-Italic[wght].woff2",
  "/fonts/Geist/webfonts/Geist-Light.woff2",
  "/fonts/Geist/webfonts/Geist-LightItalic.woff2",
  "/fonts/Geist/webfonts/Geist-Medium.woff2",
  "/fonts/Geist/webfonts/Geist-MediumItalic.woff2",
  "/fonts/Geist/webfonts/Geist-Regular.woff2",
  "/fonts/Geist/webfonts/Geist-RegularItalic.woff2",
  "/fonts/Geist/webfonts/Geist-SemiBold.woff2",
  "/fonts/Geist/webfonts/Geist-SemiBoldItalic.woff2",
  "/fonts/Geist/webfonts/Geist-Thin.woff2",
  "/fonts/Geist/webfonts/Geist-ThinItalic.woff2",
  "/fonts/Geist/webfonts/Geist[wght].woff2",
  "/fonts/GeistMono/webfonts/GeistMono-Black.woff2",
  "/fonts/GeistMono/webfonts/GeistMono-BlackItalic.woff2",
  "/fonts/GeistMono/webfonts/GeistMono-Bold.woff2",
  "/fonts/GeistMono/webfonts/GeistMono-BoldItalic.woff2",
  "/fonts/GeistMono/webfonts/GeistMono-ExtraBold.woff2",
  "/fonts/GeistMono/webfonts/GeistMono-ExtraBoldItalic.woff2",
  "/fonts/GeistMono/webfonts/GeistMono-ExtraLight.woff2",
  "/fonts/GeistMono/webfonts/GeistMono-ExtraLightItalic.woff2",
  "/fonts/GeistMono/webfonts/GeistMono-Italic.woff2",
  "/fonts/GeistMono/webfonts/GeistMono-Italic[wght].woff2",
  "/fonts/GeistMono/webfonts/GeistMono-Light.woff2",
  "/fonts/GeistMono/webfonts/GeistMono-LightItalic.woff2",
  "/fonts/GeistMono/webfonts/GeistMono-Medium.woff2",
  "/fonts/GeistMono/webfonts/GeistMono-MediumItalic.woff2",
  "/fonts/GeistMono/webfonts/GeistMono-Regular.woff2",
  "/fonts/GeistMono/webfonts/GeistMono-SemiBold.woff2",
  "/fonts/GeistMono/webfonts/GeistMono-SemiBoldItalic.woff2",
  "/fonts/GeistMono/webfonts/GeistMono-Thin.woff2",
  "/fonts/GeistMono/webfonts/GeistMono-ThinItalic.woff2",
  "/fonts/GeistMono/webfonts/GeistMono[wght].woff2"
];

const MAX_CACHE_SIZE = 50 * 1024 * 1024; // 50MB
const MAX_ITEMS_PER_CACHE = 100;

const EXTERNAL_CACHE_DOMAINS = ['fonts.googleapis.com', 'fonts.gstatic.com', 'pagead2.googlesyndication.com'];

// ===== INSTALL =====
self.addEventListener('install', (event) => {
  console.log('[SW] Installing version', CACHE_VERSION);
  self.skipWaiting(); // Activate immediately
  
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => {
        console.log('[SW] Caching core assets');
        return cache.addAll(CORE_ASSETS);
      })
      .then(() => {
        console.log('[SW] Core assets cached successfully');
      })
      .catch((err) => {
        console.warn('[SW] Failed to cache some assets:', err);
        // Continue even if some assets fail
        return Promise.resolve();
      })
  );
});

// ===== ACTIVATE =====
self.addEventListener('activate', (event) => {
  console.log('[SW] Activating version', CACHE_VERSION);
  
  event.waitUntil(
    Promise.all([
      // Clean up old caches
      caches.keys().then((cacheNames) => {
        return Promise.all(
          cacheNames
            .filter((cacheName) => {
              return cacheName !== CACHE_NAME && 
                     cacheName !== RUNTIME_CACHE &&
                     cacheName.startsWith('riznet-');
            })
            .map((cacheName) => {
              console.log('[SW] Deleting old cache:', cacheName);
              return caches.delete(cacheName);
            })
        );
      }),
      
      // Claim all clients immediately
      self.clients.claim(),
      
      // Notify all clients about update
      self.clients.matchAll().then((clients) => {
        clients.forEach((client) => {
          client.postMessage({
            type: 'SW_UPDATED',
            version: CACHE_VERSION,
          });
        });
      }),
    ])
  );
});

// ===== CACHE SIZE MANAGEMENT =====
async function limitCacheSize(cacheName, maxItems) {
  const cache = await caches.open(cacheName);
  const keys = await cache.keys();
  
  if (keys.length > maxItems) {
    // Delete oldest entries
    const toDelete = keys.slice(0, keys.length - maxItems);
    await Promise.all(toDelete.map((key) => cache.delete(key)));
    console.log(`[SW] Cleaned up ${toDelete.length} old entries from ${cacheName}`);
  }
}

// ===== FETCH HANDLER =====
self.addEventListener('fetch', (event) => {
  const request = event.request;
  const url = new URL(request.url);
  
  // Only handle GET requests
  if (request.method !== 'GET') {
    return;
  }
  
  // Ignore non-HTTP(S) requests
  if (!url.protocol.startsWith('http')) {
    return;
  }
  
  // Handle external requests
  if (url.origin !== self.location.origin) {
    if (EXTERNAL_CACHE_DOMAINS.includes(url.hostname)) {
      event.respondWith(cacheFirstExternal(request));
    }
    return;
  }
  
  // Determine caching strategy based on URL
  if (url.pathname.startsWith('/_next/static/') || url.pathname.startsWith('/fonts/') || url.pathname.toLowerCase().includes('.png') || url.pathname.toLowerCase().includes('.jpg') || url.pathname.toLowerCase().includes('.jpeg') || url.pathname.toLowerCase().includes('.svg') || url.pathname.toLowerCase().includes('.ico') || url.pathname.toLowerCase().includes('.webp') || url.pathname.toLowerCase().includes('.woff') || url.pathname.toLowerCase().includes('.woff2') || url.pathname.toLowerCase().includes('.ttf') || url.pathname.toLowerCase().includes('.eot')) {
    event.respondWith(cacheFirst(request));
  } else if (url.pathname.startsWith('/api/') || url.pathname.startsWith('/article/') || url.pathname.startsWith('/blog/')) {
    event.respondWith(networkFirst(request));
  } else if (url.pathname.startsWith('/_next/data/')) {
    event.respondWith(staleWhileRevalidate(request));
  } else {
    // Default: network-first with offline fallback
    event.respondWith(networkFirstWithOffline(request));
  }
});

// ===== CACHING STRATEGIES =====

// Cache-first: Try cache, fallback to network
async function cacheFirst(request) {
  const cached = await caches.match(request);
  if (cached) {
    return cached;
  }
  
  try {
    const response = await fetch(request);
    if (response && response.status === 200 && response.type === 'basic') {
      const cache = await caches.open(CACHE_NAME);
      await cache.put(request, response.clone());
      await limitCacheSize(CACHE_NAME, MAX_ITEMS_PER_CACHE);
    }
    return response;
  } catch (err) {
    console.error('[SW] Cache-first failed:', err);
    
    // Fallback to offline page for navigation requests
    if (request.destination === 'document') {
      return caches.match('/offline');
    }
    
    throw err;
  }
}

// Network-first: Try network, fallback to cache
async function networkFirst(request) {
  try {
    const networkResponse = await fetch(request);
    
    if (networkResponse && networkResponse.status === 200) {
      const cache = await caches.open(RUNTIME_CACHE);
      await cache.put(request, networkResponse.clone());
      await limitCacheSize(RUNTIME_CACHE, MAX_ITEMS_PER_CACHE);
    }
    
    return networkResponse;
  } catch (err) {
    console.warn('[SW] Network failed, trying cache:', err);
    
    const cached = await caches.match(request);
    if (cached) {
      return cached;
    }
    
    // Fallback to offline page for navigation requests
    if (request.destination === 'document') {
      return caches.match('/offline');
    }
    
    throw err;
  }
}

// Network-first with offline fallback
async function networkFirstWithOffline(request) {
  try {
    const networkResponse = await fetch(request);
    
    if (networkResponse && networkResponse.status === 200) {
      const cache = await caches.open(RUNTIME_CACHE);
      await cache.put(request, networkResponse.clone());
    }
    
    return networkResponse;
  } catch (err) {
    const cached = await caches.match(request);
    if (cached) {
      return cached;
    }
    
    if (request.destination === 'document') {
      return caches.match('/offline');
    }
    
    return new Response('Offline', { status: 503, statusText: 'Service Unavailable' });
  }
}

// Stale-while-revalidate: Return cache immediately, update in background
async function staleWhileRevalidate(request) {
  const cache = await caches.open(RUNTIME_CACHE);
  const cached = await cache.match(request);
  
  const networkPromise = fetch(request).then((networkResponse) => {
    if (networkResponse && networkResponse.status === 200) {
      cache.put(request, networkResponse.clone());
    }
    return networkResponse;
  }).catch((err) => {
    console.warn('[SW] SWR network update failed:', err);
    return null;
  });
  
  // Return cache immediately if available
  if (cached) {
    return cached;
  }
  
  // Wait for network if no cache
  const networkResponse = await networkPromise;
  if (networkResponse) {
    return networkResponse;
  }
  
  if (request.destination === 'document') {
    return caches.match('/offline');
  }
  
  return new Response('Offline', { status: 503, statusText: 'Service Unavailable' });
}

// Cache-first for external resources
async function cacheFirstExternal(request) {
  const cacheName = `external-${new URL(request.url).hostname}`;
  const cached = await caches.match(request);
  
  if (cached) {
    return cached;
  }
  
  try {
    const response = await fetch(request);
    if (response && response.status === 200) {
      const cache = await caches.open(cacheName);
      await cache.put(request, response.clone());
    }
    return response;
  } catch (err) {
    console.error('[SW] External cache-first failed:', err);
    throw err;
  }
}

// ===== MESSAGE HANDLER =====
self.addEventListener('message', (event) => {
  if (event.data === 'SKIP_WAITING') {
    self.skipWaiting();
  }
  
  if (event.data === 'CLEAR_CACHE') {
    event.waitUntil(
      caches.keys().then((cacheNames) => {
        return Promise.all(
          cacheNames
            .filter((name) => name.startsWith('riznet-'))
            .map((name) => caches.delete(name))
        );
      }).then(() => {
        console.log('[SW] All caches cleared');
        self.clients.matchAll().then((clients) => {
          clients.forEach((client) => {
            client.postMessage({ type: 'CACHE_CLEARED' });
          });
        });
      })
    );
  }
});

console.log('[SW] Service Worker loaded, version:', CACHE_VERSION);