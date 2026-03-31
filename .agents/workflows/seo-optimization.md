---
description: SEO Optimizasyonu - Teknik SEO, sayfa hızı, meta taglar, schema markup ve arama motoru optimizasyonu
---

# SEO Optimizasyonu

Web projelerinde arama motoru optimizasyonu uygulama workflow'u.

## Adımlar

### 1. Teknik SEO Audit
- robots.txt kontrolü
- sitemap.xml oluştur/doğrula
- Canonical URL'ler
- 404 sayfaları
- Redirect zinciri kontrolü (301/302)
- SSL sertifikası (HTTPS)
- Mobile-friendliness

### 2. Meta Tags
```html
<head>
  <!-- Essential -->
  <title>{Sayfa Başlığı} | {Marka Adı}</title>
  <meta name="description" content="{155 karakterlik açıklama}">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <link rel="canonical" href="{sayfa_url}">
  
  <!-- Open Graph (Facebook, LinkedIn) -->
  <meta property="og:type" content="website">
  <meta property="og:title" content="{başlık}">
  <meta property="og:description" content="{açıklama}">
  <meta property="og:image" content="{1200x630 görsel}">
  <meta property="og:url" content="{sayfa_url}">
  <meta property="og:site_name" content="{marka}">
  
  <!-- Twitter Card -->
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="{başlık}">
  <meta name="twitter:description" content="{açıklama}">
  <meta name="twitter:image" content="{görsel}">
  
  <!-- Favicon -->
  <link rel="icon" href="/favicon.ico" sizes="32x32">
  <link rel="icon" href="/icon.svg" type="image/svg+xml">
  <link rel="apple-touch-icon" href="/apple-touch-icon.png">
  <link rel="manifest" href="/manifest.json">
  
  <!-- Hreflang (çoklu dil) -->
  <link rel="alternate" hreflang="tr" href="{tr_url}">
  <link rel="alternate" hreflang="en" href="{en_url}">
  <link rel="alternate" hreflang="x-default" href="{default_url}">
</head>
```

### 3. Schema.org Structured Data
```html
<!-- Organization -->
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "Marka Adı",
  "url": "https://example.com",
  "logo": "https://example.com/logo.png",
  "sameAs": [
    "https://twitter.com/marka",
    "https://instagram.com/marka"
  ]
}
</script>

<!-- BreadcrumbList -->
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    {"@type": "ListItem", "position": 1, "name": "Ana Sayfa", "item": "https://example.com"},
    {"@type": "ListItem", "position": 2, "name": "Blog", "item": "https://example.com/blog"}
  ]
}
</script>

<!-- Article, Product, FAQ, LocalBusiness vb. -->
```

### 4. Heading Hiyerarşisi
- Her sayfada tek H1
- Mantıksal H2 → H3 → H4 sıralaması
- Keyword-rich ama doğal başlıklar
- H1 ve title tag uyumu

### 5. URL Yapısı
- Kısa ve anlamlı URL'ler
- Kebab-case kullanımı
- Gereksiz parametreleri kaldır
- Kategori hiyerarşisi: `/kategori/alt-kategori/sayfa`
- Trailing slash tutarlılığı

### 6. Image Optimization
```html
<img
  src="image.webp"
  alt="Açıklayıcı alt text - keyword içerikli"
  width="800"
  height="600"
  loading="lazy"
  decoding="async"
>
```
- WebP formatı kullan
- Srcset ile responsive images
- Dosya adlarını anlamlı yap (mavi-elbise-xl.webp)
- Alt text'leri açıklayıcı yaz

### 7. Core Web Vitals
- **LCP (Largest Contentful Paint)** < 2.5s
  - Hero image preload
  - Critical CSS inline
  - Font preload
- **FID/INP (Input Delay / Interaction to Next Paint)** < 200ms
  - JS bundle minimize
  - Long task kırma
  - Web worker kullanımı
- **CLS (Cumulative Layout Shift)** < 0.1
  - Image dimension belirtme
  - Font-display: swap
  - Dynamic content için alan ayırma

### 8. Performance Optimizasyonu
```html
<!-- Preload critical resources -->
<link rel="preload" href="/fonts/inter.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/hero.webp" as="image">

<!-- Preconnect to external domains -->
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="dns-prefetch" href="https://analytics.google.com">
```
- Code splitting
- Tree shaking
- Gzip/Brotli compression
- CDN kullanımı
- Service worker caching

### 9. İçerik SEO
- Keyword araştırması ve mapping
- Internal linking stratejisi
- Breadcrumb navigation
- Blog/content calendar
- FAQ sayfaları
- Evergreen content

### 10. Monitoring & Tools
- Google Search Console entegrasyonu
- Google Analytics 4
- Core Web Vitals monitoring
- Broken link checker
- Sitemap otomatik güncelleme
