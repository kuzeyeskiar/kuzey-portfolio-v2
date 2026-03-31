---
description: Internationalization (i18n) - Çoklu dil desteği, lokalizasyon ve çeviri yönetimi
---

# Internationalization (i18n) & Lokalizasyon

Çoklu dil desteği ve lokalizasyon uygulaması workflow'u.

## Adımlar

### 1. Planlama
- Desteklenecek diller (tr, en, de, fr, ar, vb.)
- RTL (Right-to-Left) dil desteği gerekli mi? (Arapça, İbranice)
- Tarih/saat formatları
- Para birimi formatları
- Çoğul form kuralları
- İçerik yönetim stratejisi

### 2. Kurulum (next-intl)
// turbo
```bash
npm install next-intl
```

### 3. Mesaj Dosyaları
```json
// messages/tr.json
{
  "common": {
    "welcome": "Hoş geldiniz",
    "login": "Giriş Yap",
    "logout": "Çıkış Yap",
    "save": "Kaydet",
    "cancel": "İptal",
    "delete": "Sil",
    "loading": "Yükleniyor...",
    "error": "Bir hata oluştu",
    "success": "Başarılı!"
  },
  "nav": {
    "home": "Ana Sayfa",
    "about": "Hakkımızda",
    "services": "Hizmetler",
    "contact": "İletişim"
  },
  "hero": {
    "title": "Dijital Dönüşümünüzü Başlatın",
    "subtitle": "Modern teknolojilerle işinizi büyütün",
    "cta": "Ücretsiz Başlayın"
  },
  "auth": {
    "loginTitle": "Hesabınıza Giriş Yapın",
    "email": "E-posta Adresi",
    "password": "Şifre",
    "forgotPassword": "Şifrenizi mi unuttunuz?",
    "noAccount": "Hesabınız yok mu? {link}",
    "register": "Kayıt Olun",
    "errors": {
      "invalidEmail": "Geçerli bir e-posta adresi giriniz",
      "passwordMin": "Şifre en az {min} karakter olmalıdır"
    }
  },
  "products": {
    "count": "{count, plural, =0 {Ürün bulunamadı} one {# ürün} other {# ürün}}",
    "price": "{price, number, currency}",
    "addToCart": "Sepete Ekle",
    "outOfStock": "Stokta Yok"
  }
}
```

```json
// messages/en.json
{
  "common": {
    "welcome": "Welcome",
    "login": "Log In",
    "logout": "Log Out"
  },
  "hero": {
    "title": "Start Your Digital Transformation",
    "subtitle": "Grow your business with modern technology",
    "cta": "Get Started Free"
  }
}
```

### 4. Next.js App Router Entegrasyonu
```typescript
// src/i18n/request.ts
import { getRequestConfig } from 'next-intl/server';

export default getRequestConfig(async ({ locale }) => ({
  messages: (await import(`../../messages/${locale}.json`)).default,
}));

// src/middleware.ts
import createMiddleware from 'next-intl/middleware';

export default createMiddleware({
  locales: ['tr', 'en', 'de'],
  defaultLocale: 'tr',
  localePrefix: 'as-needed',
});

// Kullanım
import { useTranslations } from 'next-intl';

function Hero() {
  const t = useTranslations('hero');
  return (
    <section>
      <h1>{t('title')}</h1>
      <p>{t('subtitle')}</p>
      <button>{t('cta')}</button>
    </section>
  );
}
```

### 5. Tarih & Sayı Formatları
```typescript
import { useFormatter } from 'next-intl';

function ProductCard({ product }) {
  const format = useFormatter();
  
  return (
    <div>
      <span>{format.number(product.price, { style: 'currency', currency: 'TRY' })}</span>
      <span>{format.dateTime(product.createdAt, { dateStyle: 'long' })}</span>
      <span>{format.relativeTime(product.createdAt)}</span>
    </div>
  );
}
```

### 6. RTL (Right-to-Left) Desteği
```css
/* Logical properties */
.card {
  margin-inline-start: 1rem;   /* LTR: margin-left, RTL: margin-right */
  padding-inline-end: 1rem;
  border-inline-start: 3px solid var(--primary);
  text-align: start;
}

[dir="rtl"] .icon-arrow {
  transform: scaleX(-1);
}
```

### 7. Language Switcher
```typescript
function LanguageSwitcher() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  
  const languages = [
    { code: 'tr', label: 'Türkçe', flag: '🇹🇷' },
    { code: 'en', label: 'English', flag: '🇬🇧' },
    { code: 'de', label: 'Deutsch', flag: '🇩🇪' },
  ];

  return (
    <select value={locale} onChange={(e) => router.replace(pathname, { locale: e.target.value })}>
      {languages.map(lang => (
        <option key={lang.code} value={lang.code}>
          {lang.flag} {lang.label}
        </option>
      ))}
    </select>
  );
}
```

### 8. SEO & Hreflang
```html
<link rel="alternate" hreflang="tr" href="https://example.com/sayfa">
<link rel="alternate" hreflang="en" href="https://example.com/en/page">
<link rel="alternate" hreflang="x-default" href="https://example.com/sayfa">
```

### 9. Checklist
- [ ] Tüm UI text'leri çeviri dosyalarında
- [ ] Hardcoded string yok
- [ ] Tarih/sayı formatları lokalize
- [ ] RTL layout test edildi
- [ ] Hreflang tag'leri ekli
- [ ] Language switcher çalışıyor
- [ ] Content overflow kontrolü (uzun çeviriler)
- [ ] Font desteği (özel karakterler)
