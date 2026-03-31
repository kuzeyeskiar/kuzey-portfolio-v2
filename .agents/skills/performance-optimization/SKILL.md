---
name: performance-optimization
description: Web performans optimizasyonu, bundle analizi, caching ve Core Web Vitals iyileÅŸtirme
---

# Performance Optimization Skill

## Core Web Vitals

| Metrik | Ä°yi | Ä°yileÅŸtirmeli | KÃ¶tÃ¼ |
|--------|-----|---------------|------|
| LCP    | <2.5s | 2.5-4s | >4s |
| FID/INP | <100ms | 100-300ms | >300ms |
| CLS    | <0.1 | 0.1-0.25 | >0.25 |

## Image Optimization
```typescript
// Next.js Image
import Image from 'next/image';
<Image src="/hero.jpg" alt="Hero" width={1200} height={600} priority sizes="(max-width: 768px) 100vw, 1200px" />

// Responsive images (vanilla HTML)
// <picture>
//   <source media="(max-width: 768px)" srcset="hero-mobile.webp" type="image/webp" />
//   <source srcset="hero.webp" type="image/webp" />
//   <img src="hero.jpg" alt="Hero" loading="lazy" decoding="async" />
// </picture>
```

## Code Splitting & Lazy Loading
```typescript
import dynamic from 'next/dynamic';
const HeavyChart = dynamic(() => import('@/components/Chart'), { loading: () => <Skeleton />, ssr: false });

// React.lazy
const Modal = React.lazy(() => import('./Modal'));
// <Suspense fallback={<Spinner />}><Modal /></Suspense>
```

## Bundle Analysis
```bash
npm install -D @next/bundle-analyzer
# next.config.js: const withBundleAnalyzer = require('@next/bundle-analyzer')({ enabled: process.env.ANALYZE === 'true' });
ANALYZE=true npm run build
```

## Caching Strategy
```typescript
// HTTP Cache Headers
res.setHeader('Cache-Control', 'public, max-age=31536000, immutable'); // Static assets
res.setHeader('Cache-Control', 'public, max-age=60, stale-while-revalidate=300'); // API data

// Service Worker Cache
const CACHE_NAME = 'v1';
self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then(cached =>
      cached || fetch(event.request).then(response => {
        const clone = response.clone();
        caches.open(CACHE_NAME).then(cache => cache.put(event.request, clone));
        return response;
      })
    )
  );
});
```

## Font Optimization
```html
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&display=swap" rel="stylesheet" />
```

```css
/* Font display swap */
@font-face {
  font-family: 'Inter';
  src: url('/fonts/inter.woff2') format('woff2');
  font-display: swap;
  unicode-range: U+0000-00FF;
}
```

## Referanslar
- [web.dev/vitals](https://web.dev/vitals/)
- [Lighthouse](https://developer.chrome.com/docs/lighthouse/)
