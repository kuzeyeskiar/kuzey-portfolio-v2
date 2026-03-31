---
description: Progressive Web App (PWA) - Offline-capable, installable progressive web application geliştirme
---

# Progressive Web App (PWA)

Offline çalışabilen, yüklenebilir progressive web app oluşturma workflow'u.

## Adımlar

### 1. PWA Gereksinimleri
- HTTPS üzerinde sunulmalı
- Web manifest dosyası
- Service worker
- Responsive tasarım
- App-like navigation

### 2. Web Manifest
```json
// public/manifest.json
{
  "name": "Uygulama Adı",
  "short_name": "Uygulama",
  "description": "Uygulama açıklaması",
  "start_url": "/",
  "display": "standalone",
  "background_color": "#0a0a0f",
  "theme_color": "#6366f1",
  "orientation": "portrait-primary",
  "icons": [
    { "src": "/icons/icon-72.png", "sizes": "72x72", "type": "image/png" },
    { "src": "/icons/icon-96.png", "sizes": "96x96", "type": "image/png" },
    { "src": "/icons/icon-128.png", "sizes": "128x128", "type": "image/png" },
    { "src": "/icons/icon-144.png", "sizes": "144x144", "type": "image/png" },
    { "src": "/icons/icon-152.png", "sizes": "152x152", "type": "image/png" },
    { "src": "/icons/icon-192.png", "sizes": "192x192", "type": "image/png" },
    { "src": "/icons/icon-384.png", "sizes": "384x384", "type": "image/png" },
    { "src": "/icons/icon-512.png", "sizes": "512x512", "type": "image/png", "purpose": "any maskable" }
  ],
  "screenshots": [
    { "src": "/screenshots/desktop.png", "sizes": "1280x720", "type": "image/png", "form_factor": "wide" },
    { "src": "/screenshots/mobile.png", "sizes": "390x844", "type": "image/png", "form_factor": "narrow" }
  ],
  "categories": ["productivity", "utilities"],
  "shortcuts": [
    { "name": "Yeni Oluştur", "url": "/new", "icons": [{ "src": "/icons/add.png", "sizes": "96x96" }] }
  ]
}
```

### 3. Service Worker
```javascript
// public/sw.js
const CACHE_NAME = 'app-v1';
const STATIC_ASSETS = [
  '/',
  '/index.html',
  '/styles/main.css',
  '/scripts/app.js',
  '/fonts/inter.woff2',
  '/icons/icon-192.png',
];

// Install - cache static assets
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(STATIC_ASSETS))
  );
  self.skipWaiting();
});

// Activate - clean old caches
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key)))
    )
  );
  self.clients.claim();
});

// Fetch - network first, fallback to cache
self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;

  event.respondWith(
    fetch(event.request)
      .then((response) => {
        const clone = response.clone();
        caches.open(CACHE_NAME).then(cache => cache.put(event.request, clone));
        return response;
      })
      .catch(() => caches.match(event.request))
  );
});

// Push notifications
self.addEventListener('push', (event) => {
  const data = event.data?.json() ?? { title: 'Bildirim', body: 'Yeni bildirim' };
  event.waitUntil(
    self.registration.showNotification(data.title, {
      body: data.body,
      icon: '/icons/icon-192.png',
      badge: '/icons/badge-72.png',
      actions: data.actions || [],
    })
  );
});
```

### 4. Service Worker Registration
```javascript
// Register SW
if ('serviceWorker' in navigator) {
  window.addEventListener('load', async () => {
    try {
      const reg = await navigator.serviceWorker.register('/sw.js');
      console.log('SW registered:', reg.scope);
    } catch (err) {
      console.error('SW registration failed:', err);
    }
  });
}
```

### 5. Install Prompt
```javascript
let deferredPrompt;

window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  deferredPrompt = e;
  showInstallButton();
});

async function installApp() {
  if (!deferredPrompt) return;
  deferredPrompt.prompt();
  const result = await deferredPrompt.userChoice;
  console.log('Install result:', result.outcome);
  deferredPrompt = null;
  hideInstallButton();
}
```

### 6. Offline Page
```html
<!-- public/offline.html -->
<!DOCTYPE html>
<html>
<body style="display:flex; justify-content:center; align-items:center; min-height:100vh; background:#0a0a0f; color:#fff; font-family:system-ui;">
  <div style="text-align:center;">
    <h1>📡 Çevrimdışısınız</h1>
    <p>İnternet bağlantınız yok. Lütfen bağlantınızı kontrol edin.</p>
    <button onclick="location.reload()">Yeniden Dene</button>
  </div>
</body>
</html>
```

### 7. Background Sync
```javascript
// Queue failed requests for retry
self.addEventListener('sync', (event) => {
  if (event.tag === 'sync-data') {
    event.waitUntil(syncPendingData());
  }
});

async function syncPendingData() {
  const pending = await getFromIndexedDB('pending-requests');
  for (const request of pending) {
    try {
      await fetch(request.url, request.options);
      await removeFromIndexedDB('pending-requests', request.id);
    } catch { /* will retry */ }
  }
}
```

### 8. PWA Checklist
- [ ] manifest.json mevcut ve linkli
- [ ] Service worker registered
- [ ] Offline page çalışıyor
- [ ] HTTPS aktif
- [ ] İkon seti (72-512px)
- [ ] Splash screen
- [ ] Install prompt
- [ ] Push notifications (opsiyonel)
- [ ] Background sync (opsiyonel)
- [ ] Lighthouse PWA skoru 100
