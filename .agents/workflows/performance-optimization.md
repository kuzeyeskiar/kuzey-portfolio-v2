---
description: Performance & Web Vitals - Web performans optimizasyonu, bundle analizi, caching ve Core Web Vitals iyileştirme
---

# Performance & Web Vitals Optimizasyonu

Web uygulamalarında performans optimizasyonu ve Core Web Vitals iyileştirme workflow'u.

## Adımlar

### 1. Performance Audit
// turbo
```bash
npx -y lighthouse http://localhost:3000 --output json --output html --output-path ./lighthouse-report
```
- Lighthouse skoru analizi (Performance, Accessibility, Best Practices, SEO)
- Chrome DevTools Performance panel
- Network waterfall analizi
- Bundle analyzer

### 2. Bundle Optimizasyonu
// turbo
```bash
npx -y @next/bundle-analyzer
```
```javascript
// Dynamic imports (code splitting)
const HeavyComponent = dynamic(() => import('./HeavyComponent'), {
  loading: () => <Skeleton />,
  ssr: false,
});

// Tree shaking - named imports kullan
import { debounce } from 'lodash-es'; // ✅
// import _ from 'lodash'; // ❌
```

### 3. Image Optimizasyonu
```javascript
// Next.js Image
import Image from 'next/image';
<Image
  src="/hero.jpg"
  alt="Hero"
  width={1200}
  height={600}
  priority // LCP image için
  placeholder="blur"
  blurDataURL={shimmerDataUrl}
  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
/>
```
- WebP/AVIF format
- Responsive srcset
- Lazy loading (priority olmayan images)
- Blur placeholder
- CDN image service (Cloudinary, imgix)

### 4. Font Optimizasyonu
```css
/* Font display swap */
@font-face {
  font-family: 'Inter';
  src: url('/fonts/inter-var.woff2') format('woff2');
  font-display: swap;
  font-weight: 100 900;
  unicode-range: U+0000-00FF, U+0131, U+0152-0153;
}
```
```html
<!-- Preload critical font -->
<link rel="preload" href="/fonts/inter-var.woff2" as="font" type="font/woff2" crossorigin>
```
- Variable fonts kullan (tek dosya)
- Subset fonts (sadece gerekli karakterler)
- Font-display: swap

### 5. CSS Optimizasyonu
```javascript
// Critical CSS inline
// Above-the-fold CSS'i <style> tag'inde inline et
// Geri kalan CSS'i async yükle

// Kullanılmayan CSS'i kaldır
// PurgeCSS veya framework'ün built-in purge'ü
```
- Critical CSS extraction
- CSS minification
- Unused CSS removal
- CSS containment (`contain: layout style paint`)

### 6. JavaScript Optimizasyonu
```javascript
// Debounce expensive operations
const handleSearch = debounce((query) => {
  fetchResults(query);
}, 300);

// Virtual scrolling for long lists
import { FixedSizeList } from 'react-window';

// Web Worker for heavy computation
const worker = new Worker('/worker.js');
worker.postMessage({ type: 'PROCESS_DATA', data });

// requestIdleCallback for non-urgent tasks
requestIdleCallback(() => {
  analytics.track('page_view');
});
```

### 7. Caching Stratejisi
```javascript
// Service Worker caching
// Cache-First: Static assets (fonts, images, CSS)
// Network-First: API responses, HTML
// Stale-While-Revalidate: Semi-dynamic content

// HTTP Cache headers
res.setHeader('Cache-Control', 'public, max-age=31536000, immutable'); // Static
res.setHeader('Cache-Control', 'public, max-age=0, must-revalidate'); // HTML
res.setHeader('Cache-Control', 'private, no-cache'); // User-specific

// Next.js ISR
export const revalidate = 3600; // 1 saat
```

### 8. Rendering Strategy
- **SSG (Static Site Generation)**: Blog, landing pages
- **SSR (Server-Side Rendering)**: Dynamic content, SEO-critical
- **ISR (Incremental Static Regen)**: E-commerce, catalog
- **CSR (Client-Side Rendering)**: Dashboards, admin panels
- **Streaming SSR**: Progressive page loading

### 9. Network Optimizasyonu
```html
<!-- Resource hints -->
<link rel="preconnect" href="https://api.example.com">
<link rel="dns-prefetch" href="https://cdn.example.com">
<link rel="preload" href="/critical.css" as="style">
<link rel="prefetch" href="/next-page.js">
<link rel="prerender" href="/likely-next-page">
```
- HTTP/2 multiplexing
- Brotli compression
- CDN setup
- API response compression

### 10. Monitoring
```javascript
// Web Vitals tracking
import { onCLS, onFID, onLCP, onFCP, onTTFB } from 'web-vitals';

function sendToAnalytics(metric) {
  const body = JSON.stringify({ name: metric.name, value: metric.value, id: metric.id });
  navigator.sendBeacon('/api/vitals', body);
}

onCLS(sendToAnalytics);
onFID(sendToAnalytics);
onLCP(sendToAnalytics);
```
- Real User Monitoring (RUM)
- Lighthouse CI automation
- Performance budgets
- Regression alerts
