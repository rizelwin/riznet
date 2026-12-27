#!/usr/bin/env node

import { writeFile, mkdir, readFile, readdir } from 'fs/promises';
import { existsSync } from 'fs';
import { join } from 'path';
import { fileURLToPath } from 'url';

const __dirname = fileURLToPath(new URL('.', import.meta.url));
const ROOT = join(__dirname, '..');

const CONFIG = {
  getVersion: async () => {
    try {
      const pkgPath = join(ROOT, 'package.json');
      const pkg = JSON.parse(await readFile(pkgPath, 'utf8'));
      return pkg.version || '1.0.0';
    } catch {
      return '1.0.0';
    }
  },
  
  coreAssets: [
    '/',
    '/offline',
    '/not-found',
    '/favicon.ico',
    '/favicon-16x16.png',
    '/favicon-32x32.png',
    '/android-chrome-192x192.png',
    '/android-chrome-512x512.png',
    '/android-icon-144x144.png',
    '/apple-touch-icon.png',
    '/icon-512x512-maskable.webp',
    '/icon-512x512.webp',
    '/icon-light-32x32.webp',
    '/logo.webp',
    '/og.webp',
    '/default.webp',
    '/manifest.json',
    '/assets/logo.webp',
    '/placeholder.webp',
    '/placeholder.svg',
    '/placeholder-avatar.webp',
    '/placeholder-logo.webp',
    '/placeholder-user.webp',
  ],
  
  fontPatterns: [
    '/fonts/Geist/webfonts/*.woff2',
    '/fonts/GeistMono/webfonts/*.woff2',
  ],
  
  ogImagePatterns: [
    '/og/*.webp',
  ],
  
  iconPatterns: [
    '/icons/*.svg',
    '/icons/*.webp',
  ],
  
  cacheFirstPatterns: [
    '/_next/static/',
    '/fonts/',
    '/icons/',
    '/assets/',
    '/images/',
    '/og/',
    '/testimonials/',
    '.png',
    '.jpg',
    '.jpeg',
    '.svg',
    '.ico',
    '.webp',
    '.woff',
    '.woff2',
    '.ttf',
    '.eot',
    '.otf',
  ],
  
  networkFirstPatterns: [
    '/api/',
    '/artikel/',
    '/blog/',
    '/tutorials/',
    '/reviews/',
    '/community/',
    '/docs/',
  ],
  
  swrPatterns: [
    '/_next/data/',
  ],
  
  externalCacheDomains: [
    'fonts.googleapis.com',
    'fonts.gstatic.com',
    'pagead2.googlesyndication.com',
    'googleads.g.doubleclick.net',
    'adservice.google.com',
  ],
  
  authRoutes: [
    '/login',
    '/callback',
    '/auth',
    '/api/auth',
    '/oauth',
    '/signup',
    '/register',
    '/reset-password',
  ],
  
  privateRoutes: [
    '/account/',
    '/dashboard/',
    '/cart/',
    '/checkout/',
    '/orders/',
    '/billing/',
    '/admin/',
  ],
  
  maxCacheSizeMB: 100,
  maxItemsPerCache: 200,
  
  offlinePage: '/offline',
  
  outputPath: join(ROOT, 'public', 'sw.js'),
};

const args = process.argv.slice(2);
const FLAGS = {
  force: args.includes('--force'),
  help: args.includes('--help') || args.includes('-h'),
};

if (FLAGS.help) {
  console.log(`
\x1b[1mService Worker Generator - Riz.Net Official\x1b[0m

Usage:
  node scripts/generate-sw.mjs [options]

Options:
  --force    Overwrite without confirmation
  -h, --help Show this help message

Examples:
  node scripts/generate-sw.mjs
  node scripts/generate-sw.mjs --force
  `);
  process.exit(0);
}

const log = {
  info: (msg) => console.log(`\x1b[36mℹ\x1b[0m ${msg}`),
  success: (msg) => console.log(`\x1b[32m✓\x1b[0m ${msg}`),
  warn: (msg) => console.log(`\x1b[33m⚠\x1b[0m ${msg}`),
  error: (msg) => console.error(`\x1b[31m✗\x1b[0m ${msg}`),
};

function escapeRegExp(string) {
  return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function generatePatternRegex(patterns) {
  return patterns.map(p => {
    if (p.startsWith('.') || p.endsWith('.')) {
      return `url.pathname.toLowerCase().includes('${p.toLowerCase()}')`;
    } else {
      return `url.pathname.startsWith('${p}')`;
    }
  }).join(' || ');
}

async function detectFilesInPattern(pattern) {
  const files = [];
  const publicDir = join(ROOT, 'public');
  
  const [basePath, filePattern] = pattern.split('*');
  const fullPath = join(publicDir, basePath);
  
  if (existsSync(fullPath)) {
    try {
      const dirFiles = await readdir(fullPath);
      const ext = filePattern.replace('.', '');
      
      dirFiles
        .filter(f => f.endsWith(ext))
        .forEach(f => {
          const cleanBase = basePath.startsWith('/') ? basePath : `/${basePath}`;
          files.push(`${cleanBase}${f}`);
        });
    } catch (err) {
      log.warn(`Could not read directory: ${basePath}`);
    }
  }
  
  return files;
}

async function detectDynamicAssets() {
  const allAssets = [];
  
  for (const pattern of CONFIG.fontPatterns) {
    const fonts = await detectFilesInPattern(pattern);
    allAssets.push(...fonts);
  }
  
  for (const pattern of CONFIG.ogImagePatterns) {
    const ogImages = await detectFilesInPattern(pattern);
    allAssets.push(...ogImages);
  }
  
  for (const pattern of CONFIG.iconPatterns) {
    const icons = await detectFilesInPattern(pattern);
    allAssets.push(...icons);
  }
  
  return allAssets;
}

async function generateServiceWorker() {
  log.info('Generating Service Worker...');
  
  const version = await CONFIG.getVersion();
  const dynamicAssets = await detectDynamicAssets();
  const coreAssets = [...CONFIG.coreAssets, ...dynamicAssets];
  
  const uniqueCoreAssets = [...new Set(coreAssets)];
  
  log.info(`Version: ${version}`);
  log.info(`Core assets: ${uniqueCoreAssets.length} files`);
  log.info(`  • Static: ${CONFIG.coreAssets.length}`);
  log.info(`  • Dynamic: ${dynamicAssets.length}`);
  
  const cacheFirstConditions = generatePatternRegex(CONFIG.cacheFirstPatterns);
  const networkFirstConditions = generatePatternRegex(CONFIG.networkFirstPatterns);
  const swrConditions = generatePatternRegex(CONFIG.swrPatterns);
  
  const externalDomains = CONFIG.externalCacheDomains.map(d => `'${d}'`).join(', ');
  const authRoutes = CONFIG.authRoutes.map(r => `'${r}'`).join(', ');
  const privateRoutes = CONFIG.privateRoutes.map(r => `'${r}'`).join(', ');
  
  const swContent = `const CACHE_VERSION = '${version}';
const CACHE_NAME = \`riznet-v\${CACHE_VERSION}\`;
const RUNTIME_CACHE = 'riznet-runtime';
const EXTERNAL_CACHE = 'riznet-external';
const NOTIFICATION_CACHE = 'riznet-notifications';

const CORE_ASSETS = ${JSON.stringify(uniqueCoreAssets, null, 2)};

const MAX_CACHE_SIZE = ${CONFIG.maxCacheSizeMB} * 1024 * 1024;
const MAX_ITEMS_PER_CACHE = ${CONFIG.maxItemsPerCache};

const EXTERNAL_CACHE_DOMAINS = [${externalDomains}];

const AUTH_ROUTES = [${authRoutes}];
const PRIVATE_ROUTES = [${privateRoutes}];

self.addEventListener('install', (event) => {
  console.log('[SW] Installing version', CACHE_VERSION);
  self.skipWaiting();
  
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => {
        console.log('[SW] Caching ${uniqueCoreAssets.length} core assets');
        const batchSize = 10;
        const batches = [];
        for (let i = 0; i < CORE_ASSETS.length; i += batchSize) {
          batches.push(CORE_ASSETS.slice(i, i + batchSize));
        }
        
        return batches.reduce((promise, batch) => {
          return promise.then(() => cache.addAll(batch).catch((err) => {
            console.warn('[SW] Failed to cache batch:', err);
            return Promise.resolve();
          }));
        }, Promise.resolve());
      })
      .then(() => {
        console.log('[SW] Core assets cached successfully');
      })
      .catch((err) => {
        console.warn('[SW] Failed to cache some assets:', err);
        return Promise.resolve();
      })
  );
});

self.addEventListener('activate', (event) => {
  console.log('[SW] Activating version', CACHE_VERSION);
  
  event.waitUntil(
    Promise.all([
      caches.keys().then((cacheNames) => {
        return Promise.all(
          cacheNames
            .filter((cacheName) => {
              return cacheName !== CACHE_NAME && 
                     cacheName !== RUNTIME_CACHE &&
                     cacheName !== EXTERNAL_CACHE &&
                     cacheName !== NOTIFICATION_CACHE &&
                     cacheName.startsWith('riznet-');
            })
            .map((cacheName) => {
              console.log('[SW] Deleting old cache:', cacheName);
              return caches.delete(cacheName);
            })
        );
      }),
      
      self.clients.claim(),
      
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

async function limitCacheSize(cacheName, maxItems) {
  const cache = await caches.open(cacheName);
  const keys = await cache.keys();
  
  if (keys.length > maxItems) {
    const toDelete = keys.slice(0, keys.length - maxItems);
    await Promise.all(toDelete.map((key) => cache.delete(key)));
    console.log(\`[SW] Cleaned up \${toDelete.length} old entries from \${cacheName}\`);
  }
}

self.addEventListener('fetch', (event) => {
  const request = event.request;
  const url = new URL(request.url);
  
  if (request.method !== 'GET') {
    return;
  }
  
  if (!url.protocol.startsWith('http')) {
    return;
  }
  
  const hasOAuthParams = url.searchParams.has('code') || 
                         url.searchParams.has('error') || 
                         url.searchParams.has('state');
  
  if (AUTH_ROUTES.some(route => url.pathname.startsWith(route)) || hasOAuthParams) {
    console.log('[SW] Skipping auth/OAuth request:', url.pathname);
    return;
  }
  
  if (PRIVATE_ROUTES.some(route => url.pathname.startsWith(route))) {
    console.log('[SW] Skipping private route:', url.pathname);
    return;
  }
  
  if (url.origin !== self.location.origin) {
    if (EXTERNAL_CACHE_DOMAINS.includes(url.hostname)) {
      event.respondWith(cacheFirstExternal(request));
    }
    return;
  }
  
  if (${cacheFirstConditions}) {
    event.respondWith(cacheFirst(request));
  } else if (${networkFirstConditions}) {
    event.respondWith(networkFirst(request));
  } else if (${swrConditions}) {
    event.respondWith(staleWhileRevalidate(request));
  } else {
    event.respondWith(networkFirstWithOffline(request));
  }
});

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
    
    if (request.destination === 'document') {
      return caches.match('${CONFIG.offlinePage}');
    }
    
    throw err;
  }
}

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
    
    if (request.destination === 'document') {
      return caches.match('${CONFIG.offlinePage}');
    }
    
    throw err;
  }
}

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
      return caches.match('${CONFIG.offlinePage}');
    }
    
    return new Response('Offline', { status: 503, statusText: 'Service Unavailable' });
  }
}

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
  
  if (cached) {
    return cached;
  }
  
  const networkResponse = await networkPromise;
  if (networkResponse) {
    return networkResponse;
  }
  
  if (request.destination === 'document') {
    return caches.match('${CONFIG.offlinePage}');
  }
  
  return new Response('Offline', { status: 503, statusText: 'Service Unavailable' });
}

async function cacheFirstExternal(request) {
  const cacheName = EXTERNAL_CACHE;
  const cached = await caches.match(request);
  
  if (cached) {
    return cached;
  }
  
  try {
    const response = await fetch(request);
    if (response && response.status === 200) {
      const cache = await caches.open(cacheName);
      await cache.put(request, response.clone());
      await limitCacheSize(cacheName, MAX_ITEMS_PER_CACHE);
    }
    return response;
  } catch (err) {
    console.error('[SW] External cache-first failed:', err);
    throw err;
  }
}

self.addEventListener('push', (event) => {
  if (!event.data) {
    console.warn('[SW] Push event has no data');
    return;
  }

  let data;
  try {
    data = event.data.json();
  } catch (err) {
    console.error('[SW] Failed to parse push data:', err);
    data = {
      title: 'Notification',
      body: event.data.text(),
      type: 'info',
    };
  }

  const notificationId = data.id || \`notif-\${Date.now()}\`;
  const timestamp = new Date().toISOString();

  const options = {
    body: data.body || data.message || '',
    icon: data.icon || '/icon-512x512.webp',
    badge: data.badge || '/icon-512x512-maskable.webp',
    vibrate: [200, 100, 200, 100, 200],
    tag: data.tag || notificationId,
    requireInteraction: data.require_interaction !== false,
    silent: data.silent || false,
    renotify: data.renotify || false,
    data: {
      ...data.data,
      id: notificationId,
      type: data.type || 'info',
      link: data.link || data.url || '/dashboard',
      timestamp: timestamp,
    },
    actions: data.actions || [
      {
        action: 'view',
        title: 'View',
        icon: '/icon-512x512.webp',
      },
      {
        action: 'close',
        title: 'Close',
        icon: '/icon-512x512.webp',
      },
    ],
  };

  const notificationPromise = self.registration.showNotification(
    data.title || 'New Notification',
    options
  );

  const cachePromise = caches.open(NOTIFICATION_CACHE).then(async (cache) => {
    await cache.put(
      new Request(\`/notification/\${notificationId}\`),
      new Response(JSON.stringify({
        id: notificationId,
        title: data.title || 'New Notification',
        body: data.body || data.message || '',
        type: data.type || 'info',
        link: data.link || data.url || '/dashboard',
        timestamp: timestamp,
        is_read: false,
      }))
    );
    await limitCacheSize(NOTIFICATION_CACHE, 50);
  });

  const broadcastPromise = self.clients.matchAll().then((clients) => {
    clients.forEach((client) => {
      client.postMessage({
        type: 'NEW_NOTIFICATION',
        notification: {
          id: notificationId,
          title: data.title || 'New Notification',
          body: data.body || data.message || '',
          type: data.type || 'info',
          link: data.link || data.url || '/dashboard',
          timestamp: timestamp,
        },
      });
    });
  });

  event.waitUntil(
    Promise.all([notificationPromise, cachePromise, broadcastPromise])
  );
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();

  const notificationData = event.notification.data || {};
  const action = event.action || 'view';
  const urlToOpen = notificationData.link || '/dashboard';
  const notificationId = notificationData.id;

  if (action === 'close') {
    event.waitUntil(
      trackNotificationAction(notificationId, 'closed')
    );
    return;
  }

  const clickPromise = trackNotificationAction(notificationId, 'clicked', urlToOpen);

  const windowPromise = clients.matchAll({
    type: 'window',
    includeUncontrolled: true,
  }).then((clientList) => {
    for (let i = 0; i < clientList.length; i++) {
      const client = clientList[i];
      if (client.url && client.url.includes(urlToOpen) && 'focus' in client) {
        return client.focus();
      }
    }
    
    for (let i = 0; i < clientList.length; i++) {
      const client = clientList[i];
      if ('focus' in client) {
        client.postMessage({
          type: 'NOTIFICATION_CLICKED',
          notification: notificationData,
          action: action,
        });
        return client.focus();
      }
    }
    
    if (clients.openWindow) {
      return clients.openWindow(urlToOpen);
    }
  });

  event.waitUntil(Promise.all([clickPromise, windowPromise]));
});

self.addEventListener('notificationclose', (event) => {
  const notificationData = event.notification.data || {};
  const notificationId = notificationData.id;

  event.waitUntil(
    trackNotificationAction(notificationId, 'dismissed')
  );
});

async function trackNotificationAction(notificationId, action, url) {
  if (!notificationId) return;

  try {
    const cache = await caches.open(NOTIFICATION_CACHE);
    const request = new Request(\`/notification/\${notificationId}\`);
    const response = await cache.match(request);
    
    if (response) {
      const data = await response.json();
      data.is_read = action === 'clicked';
      data.action = action;
      data.action_timestamp = new Date().toISOString();
      if (url) data.clicked_url = url;
      
      await cache.put(
        request,
        new Response(JSON.stringify(data))
      );
    }

    self.clients.matchAll().then((clients) => {
      clients.forEach((client) => {
        client.postMessage({
          type: 'NOTIFICATION_ACTION',
          notificationId: notificationId,
          action: action,
          url: url,
        });
      });
    });
  } catch (err) {
    console.error('[SW] Failed to track notification action:', err);
  }
}

self.addEventListener('pushsubscriptionchange', (event) => {
  console.log('[SW] Push subscription changed');

  const resubscribePromise = (async () => {
    try {
      const newSubscription = await self.registration.pushManager.subscribe({
        userVisibleOnly: true,
        applicationServerKey: event.oldSubscription?.options?.applicationServerKey,
      });

      self.clients.matchAll().then((clients) => {
        clients.forEach((client) => {
          client.postMessage({
            type: 'PUSH_SUBSCRIPTION_CHANGED',
            subscription: newSubscription.toJSON(),
          });
        });
      });

      return newSubscription;
    } catch (err) {
      console.error('[SW] Failed to resubscribe:', err);
      
      self.clients.matchAll().then((clients) => {
        clients.forEach((client) => {
          client.postMessage({
            type: 'PUSH_SUBSCRIPTION_FAILED',
            error: err.message,
          });
        });
      });
      
      throw err;
    }
  })();

  event.waitUntil(resubscribePromise);
});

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
  
  if (event.data === 'GET_VERSION') {
    event.source.postMessage({
      type: 'VERSION',
      version: CACHE_VERSION,
    });
  }

  if (event.data && event.data.type === 'GET_NOTIFICATIONS') {
    event.waitUntil(
      caches.open(NOTIFICATION_CACHE).then(async (cache) => {
        const keys = await cache.keys();
        const notifications = [];
        
        for (const key of keys) {
          const response = await cache.match(key);
          if (response) {
            const data = await response.json();
            notifications.push(data);
          }
        }
        
        event.source.postMessage({
          type: 'NOTIFICATIONS_LIST',
          notifications: notifications,
        });
      })
    );
  }

  if (event.data && event.data.type === 'MARK_NOTIFICATION_READ') {
    const notificationId = event.data.notificationId;
    event.waitUntil(
      caches.open(NOTIFICATION_CACHE).then(async (cache) => {
        const request = new Request(\`/notification/\${notificationId}\`);
        const response = await cache.match(request);
        
        if (response) {
          const data = await response.json();
          data.is_read = true;
          data.read_timestamp = new Date().toISOString();
          
          await cache.put(
            request,
            new Response(JSON.stringify(data))
          );
        }
      })
    );
  }

  if (event.data && event.data.type === 'SHOW_NOTIFICATION') {
    const data = event.data.notification;
    event.waitUntil(
      self.registration.showNotification(data.title, {
        body: data.body,
        icon: data.icon || '/icon-512x512.webp',
        badge: data.badge || '/icon-512x512-maskable.webp',
        tag: data.tag || \`local-\${Date.now()}\`,
        data: {
          ...data.data,
          id: data.id || \`local-\${Date.now()}\`,
          type: data.type || 'info',
          link: data.link || '/dashboard',
          timestamp: new Date().toISOString(),
        },
      })
    );
  }
});

console.log('[SW] Service Worker loaded, version:', CACHE_VERSION);
`;

  const publicDir = join(ROOT, 'public');
  if (!existsSync(publicDir)) {
    await mkdir(publicDir, { recursive: true });
  }
  
  await writeFile(CONFIG.outputPath, swContent.trim(), 'utf8');
  
  log.success(`Service Worker generated: ${CONFIG.outputPath}`);
  log.info(`  • Version: ${version}`);
  log.info(`  • Core assets: ${uniqueCoreAssets.length} files`);
  log.info(`  • Max cache size: ${CONFIG.maxCacheSizeMB}MB`);
  log.info(`  • Max items per cache: ${CONFIG.maxItemsPerCache}`);
  log.info(`  • Auth routes excluded: ${CONFIG.authRoutes.join(', ')}`);
  log.info(`  • Private routes excluded: ${CONFIG.privateRoutes.join(', ')}`);
  log.info(`  • Push notifications: enabled`);
  log.info(`  • Notification cache: enabled`);
}

async function main() {
  console.log('\n\x1b[1m  Service Worker Generator - Riz.Net Official\x1b[0m\n');
  
  await generateServiceWorker();
  
  console.log(`\n\x1b[1m Service Worker generation completed!\x1b[0m\n`);
}

main().catch((err) => {
  log.error(`Fatal error: ${err.message}`);
  console.error(err.stack);
  process.exit(1);
});