#!/usr/bin/env node
/**
 * Service Worker Generator - Riz.Net Official
 * 
 * Generates production-ready service worker with:
 * - Version-based cache invalidation
 * - Smart caching strategies
 * - Offline fallback
 * - Cache size management
 * - Update notifications
 * 
 * Usage:
 *   node scripts/generate-sw.mjs [--force]
 */

import { writeFile, mkdir, readFile } from 'fs/promises';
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
    '/favicon.ico',
    '/favicon-192x192.png',
    '/favicon-512x512.png',
    '/apple-touch-icon.png',
    '/icon.svg',
    '/og/default.jpg',
  ],
  
  fontPatterns: [
    '/fonts/Geist/webfonts/*.woff2',
    '/fonts/GeistMono/webfonts/*.woff2',
  ],
  
  cacheFirstPatterns: [
    '/_next/static/',
    '/fonts/',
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
  ],
  
  networkFirstPatterns: [
    '/api/',
    '/article/',
    '/blog/',
  ],
  
  swrPatterns: [
    '/_next/data/',
  ],
  
  externalCacheDomains: [
    'fonts.googleapis.com',
    'fonts.gstatic.com',
    'pagead2.googlesyndication.com',
  ],
  
  maxCacheSizeMB: 50,
  maxItemsPerCache: 100,
  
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

// ===== UTILITIES =====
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

async function detectFontFiles() {
  const fonts = [];
  const publicDir = join(ROOT, 'public');
  
  for (const pattern of CONFIG.fontPatterns) {
    const [basePath, filePattern] = pattern.split('*');
    const fullPath = join(publicDir, basePath);
    
    if (existsSync(fullPath)) {
      try {
        const { readdir } = await import('fs/promises');
        const files = await readdir(fullPath);
        const ext = filePattern.replace('.', '');
        
        files
          .filter(f => f.endsWith(ext))
          .forEach(f => {
            fonts.push(`/fonts/${basePath.split('/fonts/')[1]}${f}`);
          });
      } catch (err) {
        log.warn(`Could not read font directory: ${basePath}`);
      }
    }
  }
  
  return fonts;
}

async function generateServiceWorker() {
  log.info('Generating Service Worker...');
  
  const version = await CONFIG.getVersion();
  const fonts = await detectFontFiles();
  const coreAssets = [...CONFIG.coreAssets, ...fonts];
  
  log.info(`Version: ${version}`);
  log.info(`Core assets: ${coreAssets.length} files`);
  
  const cacheFirstConditions = generatePatternRegex(CONFIG.cacheFirstPatterns);
  const networkFirstConditions = generatePatternRegex(CONFIG.networkFirstPatterns);
  const swrConditions = generatePatternRegex(CONFIG.swrPatterns);
  
  const externalDomains = CONFIG.externalCacheDomains.map(d => `'${d}'`).join(', ');
  
  const swContent = `/**
 * Service Worker - Riz.Net Official
 * Version: ${version}
 * Generated: ${new Date().toISOString()}
 * 
 * Caching Strategies:
 * - Cache-first: Static assets (images, fonts, CSS, JS)
 * - Network-first: API calls, dynamic content
 * - Stale-while-revalidate: Data that changes occasionally
 */

const CACHE_VERSION = '${version}';
const CACHE_NAME = \`riznet-v\${CACHE_VERSION}\`;
const RUNTIME_CACHE = 'riznet-runtime';

const CORE_ASSETS = ${JSON.stringify(coreAssets, null, 2)};

const MAX_CACHE_SIZE = ${CONFIG.maxCacheSizeMB} * 1024 * 1024; // ${CONFIG.maxCacheSizeMB}MB
const MAX_ITEMS_PER_CACHE = ${CONFIG.maxItemsPerCache};

const EXTERNAL_CACHE_DOMAINS = [${externalDomains}];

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
    console.log(\`[SW] Cleaned up \${toDelete.length} old entries from \${cacheName}\`);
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
  if (${cacheFirstConditions}) {
    event.respondWith(cacheFirst(request));
  } else if (${networkFirstConditions}) {
    event.respondWith(networkFirst(request));
  } else if (${swrConditions}) {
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
      return caches.match('${CONFIG.offlinePage}');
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
      return caches.match('${CONFIG.offlinePage}');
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
      return caches.match('${CONFIG.offlinePage}');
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
    return caches.match('${CONFIG.offlinePage}');
  }
  
  return new Response('Offline', { status: 503, statusText: 'Service Unavailable' });
}

// Cache-first for external resources
async function cacheFirstExternal(request) {
  const cacheName = \`external-\${new URL(request.url).hostname}\`;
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
`;

  const publicDir = join(ROOT, 'public');
  if (!existsSync(publicDir)) {
    await mkdir(publicDir, { recursive: true });
  }
  
  await writeFile(CONFIG.outputPath, swContent.trim(), 'utf8');
  
  log.success(`Service Worker generated: ${CONFIG.outputPath}`);
  log.info(`  • Version: ${version}`);
  log.info(`  • Core assets: ${coreAssets.length} files`);
  log.info(`  • Max cache size: ${CONFIG.maxCacheSizeMB}MB`);
  log.info(`  • Max items per cache: ${CONFIG.maxItemsPerCache}`);
}

async function main() {
  console.log('\n\x1b[1m⚙️  Service Worker Generator - Riz.Net Official\x1b[0m\n');
  
  await generateServiceWorker();
  
  console.log(`\n\x1b[1m✅ Service Worker generation completed!\x1b[0m\n`);
}

main().catch((err) => {
  log.error(`Fatal error: ${err.message}`);
  console.error(err.stack);
  process.exit(1);
});