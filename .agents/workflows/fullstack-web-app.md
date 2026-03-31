---
description: Full-Stack Web Uygulaması Oluşturma - Sıfırdan production-ready web uygulaması geliştirme
---

# Full-Stack Web Uygulaması Oluşturma

Bu workflow, modern bir full-stack web uygulamasını sıfırdan production-ready seviyeye getirmek için kullanılır.

## Adımlar

### 1. Proje Gereksinim Analizi
- Kullanıcıdan proje kapsamını, hedef kitleyi ve temel özellikleri öğren
- Teknoloji stack'ini belirle (React/Next.js/Vue/Svelte, backend seçimi, veritabanı)
- Proje yapısını planla

### 2. Proje Scaffolding
// turbo
```bash
npx -y create-next-app@latest ./ --typescript --tailwind --eslint --app --src-dir --import-alias "@/*" --use-npm
```
NOT: Kullanıcı farklı bir framework isterse uygun komutu kullan.

### 3. Dizin Yapısını Oluştur
// turbo
```bash
mkdir -p src/components src/lib src/hooks src/types src/styles src/utils src/services src/context
```

### 4. Design System Kurulumu
- `src/styles/globals.css` → CSS değişkenleri, renk paleti, tipografi, spacing sistemi
- `src/styles/animations.css` → Micro-animasyonlar ve geçişler
- Google Fonts entegrasyonu (Inter, Outfit, Poppins vb.)

### 5. Layout ve Navigation
- Root layout oluştur (`src/app/layout.tsx`)
- Header/Navbar component'i
- Footer component'i
- Responsive sidebar (gerekirse)
- Mobile hamburger menü

### 6. Sayfa Geliştirme
- Her sayfa için route oluştur
- SEO meta tag'leri ekle (title, description, OpenGraph)
- Loading ve error state'leri
- Skeleton loader'lar

### 7. API Entegrasyonu
- API route'ları oluştur (`src/app/api/`)
- Service layer implementasyonu (`src/services/`)
- Error handling middleware
- Rate limiting

### 8. State Management
- Context API veya Zustand kurulumu
- Global state tanımları
- Persistent state (localStorage)

### 9. Form & Validasyon
- Form component'leri
- Client-side validasyon (Zod/Yup)
- Server-side validasyon
- Error mesajları

### 10. Authentication (Opsiyonel)
- NextAuth.js veya custom auth
- Login/Register sayfaları
- Protected route'lar
- Session yönetimi

### 11. Testing
// turbo
```bash
npm run build
```
- Build hataları kontrol et
- Tarayıcıda görsel test yap
- Responsive test (mobile, tablet, desktop)

### 12. Performance Optimizasyonu
- Image optimization (next/image)
- Code splitting
- Lazy loading
- Bundle analyzer kontrolü

### 13. Deployment Hazırlığı
- Environment variables (.env.local)
- Error tracking (Sentry opsiyonel)
- Analytics (Google Analytics opsiyonel)
- Final build ve test
