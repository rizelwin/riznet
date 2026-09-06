const CACHE_VERSION = '0.6.4';
const CACHE_NAME = `riznet-v${CACHE_VERSION}`;
const RUNTIME_CACHE = 'riznet-runtime';
const EXTERNAL_CACHE = 'riznet-external';
const NOTIFICATION_CACHE = 'riznet-notifications';

const CORE_ASSETS = [
  "/",
  "/offline",
  "/not-found",
  "/favicon.ico",
  "/favicon-16x16.png",
  "/favicon-32x32.png",
  "/android-chrome-192x192.png",
  "/android-chrome-512x512.png",
  "/android-icon-144x144.png",
  "/apple-touch-icon.png",
  "/icon-512x512-maskable.webp",
  "/icon-512x512.webp",
  "/icon-light-32x32.webp",
  "/logo.webp",
  "/og.webp",
  "/default.webp",
  "/manifest.json",
  "/assets/logo.webp",
  "/placeholder.webp",
  "/placeholder.svg",
  "/placeholder-avatar.webp",
  "/placeholder-logo.webp",
  "/placeholder-user.webp",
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
  "/fonts/GeistMono/webfonts/GeistMono[wght].woff2",
  "/og/7-fitur-tersembunyi-windows-11-perbaiki-jaringan.webp",
  "/og/apa-itu-room-hp-dan-bahayanya-link-resmi-2026.webp",
  "/og/aplikasi-terblokir-firewall-windows-izinkan.webp",
  "/og/aplikasi-tidak-bisa-akses-internet-wifi-normal.webp",
  "/og/atasi-error-0x80240017-windows-update-tidak-bisa-jalan.webp",
  "/og/atasi-error-irql-not-less-or-equal-windows-11.webp",
  "/og/atasi-error-kernel-security-check-failure-windows-11.webp",
  "/og/atasi-file-corrupt-tidak-bisa-dibuka-di-windows.webp",
  "/og/atasi-hp-infinix-note-30-layar-bergaris.webp",
  "/og/atasi-hp-iphone-12-face-id-tidak-bekerja.webp",
  "/og/atasi-hp-iphone-13-pro-max-overheat-main-genshin.webp",
  "/og/atasi-hp-xiaomi-13-tidak-bisa-cas-cepat.webp",
  "/og/atasi-laptop-dell-g15-thermal-throttling-saat-streaming.webp",
  "/og/atasi-layar-sentuh-tidak-responsif-oppo-a78.webp",
  "/og/atasi-wifi-adapter-tidak-terdeteksi-di-device-manager.webp",
  "/og/atasi-wifi-sering-disconnect-sendiri-di-windows-10-11.webp",
  "/og/bahaya-software-bajakan-malware-kerusakan.webp",
  "/og/beri-izin-internet-aplikasi-android-windows.webp",
  "/og/bersihkan-cache-aplikasi-rusak-error-jaringan.webp",
  "/og/cara-agar-penyimpanan-hp-tidak-cepat-penuh.webp",
  "/og/cara-atasi-error-0x80070002-di-windows-11-saat-update.webp",
  "/og/cara-atasi-error-0x8007000f-device-tidak-berfungsi.webp",
  "/og/cara-atasi-error-0x80070020-proses-tidak-bisa-diakses.webp",
  "/og/cara-atasi-error-0x8007007e-dll-tidak-ditemukan.webp",
  "/og/cara-atasi-fps-drop-di-laptop-lenovo-legion-saat-main-pubg.webp",
  "/og/cara-atasi-hp-nge-lag-saat-main-game.webp",
  "/og/cara-atasi-laptop-cepat-panas-overheating.webp",
  "/og/cara-atasi-wifi-connected-tapi-no-internet-di-windows-11.webp",
  "/og/cara-atasi-wifi-tidak-mau-connect-di-xiaomi-redmi-note-12.webp",
  "/og/cara-backup-data-sebelum-servis-hp-laptop.webp",
  "/og/cara-backup-iphone-ke-pc-tanpa-itunes.webp",
  "/og/cara-backup-whatsapp-ke-google-drive-otomatis.webp",
  "/og/cara-bersihkan-kipas-laptop-gaming-tanpa-bongkar-total.webp",
  "/og/cara-bersihkan-ram-hp-agar-tidak-lemot.webp",
  "/og/cara-cek-keaslian-windows-office-laptop.webp",
  "/og/cara-fix-err-connection-reset-di-semua-browser.webp",
  "/og/cara-fix-err-ssl-protocol-error-website-tidak-bisa-dibuka.webp",
  "/og/cara-fix-error-0x80070057-parameter-tidak-benar.webp",
  "/og/cara-fix-error-0x80070643-instalasi-gagal-total.webp",
  "/og/cara-fix-error-bsod-critical-process-died-windows-10-11.webp",
  "/og/cara-fix-error-unmountable-boot-device-windows-11.webp",
  "/og/cara-fix-hp-samsung-m14-tidak-bisa-install-aplikasi.webp",
  "/og/cara-fix-hp-vivo-y27-lemot-setelah-update.webp",
  "/og/cara-fix-hp-xiaomi-redmi-12-wifi-lemot.webp",
  "/og/cara-fix-iphone-11-bootloop-setelah-ganti-baterai.webp",
  "/og/cara-fix-speaker-hp-infinix-hot-30-tidak-bunyi.webp",
  "/og/cara-ganti-thermal-paste-laptop-gaming-dengan-benar.webp",
  "/og/cara-gunakan-network-reset-windows-aman.webp",
  "/og/cara-hemat-baterai-hp-tahan-seharian.webp",
  "/og/cara-install-blackarch-linux-rufus-usb-bootable-2026.webp",
  "/og/cara-mempercepat-koneksi-wifi-indihome-di-rumah.webp",
  "/og/cara-mengatasi-error-0x8007000d-saat-install-aplikasi.webp",
  "/og/cara-mengatasi-error-0x8007000e-out-of-memory.webp",
  "/og/cara-mengatasi-error-0xc000007b-aplikasi-tidak-bisa-dibuka.webp",
  "/og/cara-mengatasi-hp-oppo-a58-mikrofon-tidak-berfungsi.webp",
  "/og/cara-mengatasi-hp-realme-11-pro-kamera-error.webp",
  "/og/cara-mengatasi-kamera-blur-di-vivo-v29.webp",
  "/og/cara-mengatasi-sinyal-hilang-timbul-samsung-s23.webp",
  "/og/cara-meningkatkan-sinyal-hp-tips-praktis.webp",
  "/og/cara-merawat-hp-awet-dan-tidak-mudah-rusak.webp",
  "/og/cara-optimasi-setting-genshin-impact-laptop-spek-rendah.webp",
  "/og/cara-perbaiki-driver-wifi-hilang-windows.webp",
  "/og/cara-percepat-koneksi-wifi-di-rumah.webp",
  "/og/cara-recover-data-dari-ssd-yang-gagal-boot.webp",
  "/og/cara-recover-foto-terhapus-di-hp-android-tanpa-root.webp",
  "/og/cara-recover-video-terhapus-di-iphone-tanpa-backup.webp",
  "/og/cara-setting-dns-cloudflare-1-1-1-1-di-windows-11.webp",
  "/og/cara-undervolting-cpu-laptop-asus-rog-untuk-turunkan-suhu.webp",
  "/og/cek-keaslian-windows-office-laptop.webp",
  "/og/deteksi-wifi-diblokir-isp-router-solusi.webp",
  "/og/dns-tidak-merespons-ganti-google-cloudflare.webp",
  "/og/emulator-ringan-untuk-pc-low-end-2025-link-resmi.webp",
  "/og/emulator-ringan-untuk-pc-low-end-2026-link-resmi.webp",
  "/og/fix-error-0x800f0922-windows-10-gagal-install-update.webp",
  "/og/fix-error-dpc-watchdog-violation-bsod-laptop.webp",
  "/og/fix-error-inaccessible-boot-device-windows-11.webp",
  "/og/fix-error-video-tdr-failure-bsod-saat-main-game.webp",
  "/og/fix-laptop-acer-predator-shutdown-sendiri-saat-gaming.webp",
  "/og/fix-sd-card-korup-tidak-bisa-dibuka-di-hp-android.webp",
  "/og/foto-teknisi.webp",
  "/og/ft1.webp",
  "/og/ganti-mac-address-jaringan-dibatasi-aman.webp",
  "/og/google-up-beta-resmi-google-fitur-cara-aktivasi.webp",
  "/og/hp-bisa-hotspot-tapi-laptop-tidak-nyambung.webp",
  "/og/hp-cepat-panas-saat-pakai-hotspot-solusi.webp",
  "/og/hp-terhubung-wifi-tapi-tidak-bisa-internet.webp",
  "/og/ip-address-tidak-valid-windows-perbaikan.webp",
  "/og/laptop-lemot-setelah-update-windows.webp",
  "/og/masalah-roaming-jaringan-hp-stabilkan-sinyal.webp",
  "/og/masalah-wifi-hp-samsung-xiaomi-iphone-per-merek.webp",
  "/og/penyebab-hp-restart-sendiri-dan-solusinya.webp",
  "/og/penyimpanan-penuh-bikin-error-jaringan-hp.webp",
  "/og/perbedaan-ssd-dan-hdd-mana-lebih-awet.webp",
  "/og/powershell-diagnosa-masalah-wifi-pemula.webp",
  "/og/ram-naik-lagi-teknisi-capek-jelasin.webp",
  "/og/sharing-wifi-laptop-ke-hp-hotspot-windows.webp",
  "/og/solusi-dns-probe-finished-bad-config-chrome-error.webp",
  "/og/solusi-error-0x80070005-access-denied-windows-11.webp",
  "/og/solusi-error-memory-management-bsod-windows-10.webp",
  "/og/solusi-error-system-thread-exception-not-handled.webp",
  "/og/solusi-flashdisk-write-protected-tidak-bisa-dihapus.webp",
  "/og/solusi-hardisk-bunyi-klik-klik-tidak-terdeteksi.webp",
  "/og/solusi-hardisk-external-tidak-terdeteksi-di-windows-11.webp",
  "/og/solusi-hp-oppo-reno-8-baterai-cepat-habis.webp",
  "/og/solusi-hp-realme-c55-sering-restart-sendiri.webp",
  "/og/solusi-hp-samsung-a14-tidak-bisa-terima-otp.webp",
  "/og/solusi-hp-samsung-a54-cepat-panas-saat-charging.webp",
  "/og/solusi-hp-vivo-v27-fingerprint-error.webp",
  "/og/solusi-laptop-asus-tuf-fan-berisik-saat-idle.webp",
  "/og/solusi-laptop-bisa-connect-wifi-tapi-tidak-bisa-browsing.webp",
  "/og/solusi-laptop-hp-overtone-overheating-main-gta-v.webp",
  "/og/solusi-laptop-msi-gaming-cepat-panas-saat-main-valorant.webp",
  "/og/solusi-laptop-tidak-bisa-connect-wifi-kantor-802-1x.webp",
  "/og/undervolting-cpu-gpu-laptop-gaming-turun-panas.webp",
  "/og/whatsapp-instagram-tidak-bisa-terbuka-solusi.webp",
  "/og/wifi-terhubung-tapi-tidak-ada-internet-windows.webp",
  "/og/windows-11-24h2-fitur-resmi-microsoft.webp",
  "/og/windows-11-25h2-harus-upgrade-cek-syarat-tpm-npu-pluton.webp",
  "/icons/facebook.svg",
  "/icons/instagram.svg",
  "/icons/tiktok.svg",
  "/icons/Twitter.svg",
  "/icons/whatsapp.svg",
  "/icons/youtube.svg",
  "/icons/feedback.webp",
  "/icons/whatsapp.webp"
];

const MAX_CACHE_SIZE = 100 * 1024 * 1024;
const MAX_ITEMS_PER_CACHE = 200;

const EXTERNAL_CACHE_DOMAINS = ['fonts.googleapis.com', 'fonts.gstatic.com', 'pagead2.googlesyndication.com', 'googleads.g.doubleclick.net', 'adservice.google.com'];

const AUTH_ROUTES = ['/login', '/callback', '/auth', '/api/auth', '/oauth', '/signup', '/register', '/reset-password'];
const PRIVATE_ROUTES = ['/account/', '/dashboard/', '/cart/', '/checkout/', '/orders/', '/billing/', '/admin/'];

self.addEventListener('install', (event) => {
  console.log('[SW] Installing version', CACHE_VERSION);
  self.skipWaiting();
  
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => {
        console.log('[SW] Caching 189 core assets');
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
    console.log(`[SW] Cleaned up ${toDelete.length} old entries from ${cacheName}`);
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
  
  if (url.pathname.startsWith('/_next/static/') || url.pathname.startsWith('/fonts/') || url.pathname.startsWith('/icons/') || url.pathname.startsWith('/assets/') || url.pathname.startsWith('/images/') || url.pathname.startsWith('/og/') || url.pathname.startsWith('/testimonials/') || url.pathname.toLowerCase().includes('.png') || url.pathname.toLowerCase().includes('.jpg') || url.pathname.toLowerCase().includes('.jpeg') || url.pathname.toLowerCase().includes('.svg') || url.pathname.toLowerCase().includes('.ico') || url.pathname.toLowerCase().includes('.webp') || url.pathname.toLowerCase().includes('.woff') || url.pathname.toLowerCase().includes('.woff2') || url.pathname.toLowerCase().includes('.ttf') || url.pathname.toLowerCase().includes('.eot') || url.pathname.toLowerCase().includes('.otf')) {
    event.respondWith(cacheFirst(request));
  } else if (url.pathname.startsWith('/api/') || url.pathname.startsWith('/artikel/') || url.pathname.startsWith('/blog/') || url.pathname.startsWith('/tutorials/') || url.pathname.startsWith('/reviews/') || url.pathname.startsWith('/community/') || url.pathname.startsWith('/docs/')) {
    event.respondWith(networkFirst(request));
  } else if (url.pathname.startsWith('/_next/data/')) {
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
      return caches.match('/offline');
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
      return caches.match('/offline');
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
      return caches.match('/offline');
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
    return caches.match('/offline');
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

  const notificationId = data.id || `notif-${Date.now()}`;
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
      new Request(`/notification/${notificationId}`),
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
    const request = new Request(`/notification/${notificationId}`);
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
        const request = new Request(`/notification/${notificationId}`);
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
        tag: data.tag || `local-${Date.now()}`,
        data: {
          ...data.data,
          id: data.id || `local-${Date.now()}`,
          type: data.type || 'info',
          link: data.link || '/dashboard',
          timestamp: new Date().toISOString(),
        },
      })
    );
  }
});

console.log('[SW] Service Worker loaded, version:', CACHE_VERSION);