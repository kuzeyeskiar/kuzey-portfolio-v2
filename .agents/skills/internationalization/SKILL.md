---
name: internationalization
description: Çoklu dil desteği, lokalizasyon ve çeviri yönetimi için kapsamlı skill seti
---

# Internationalization (i18n) Skill

Çoklu dil desteği, RTL layout, tarih/sayı formatları ve çeviri yönetimi.

## next-intl Entegrasyonu

```bash
npm install next-intl
```

### Yapılandırma
```typescript
// i18n.ts
import { getRequestConfig } from 'next-intl/server';
export default getRequestConfig(async ({ locale }) => ({
  messages: (await import(`./messages/${locale}.json`)).default,
}));

// messages/tr.json
{
  "common": { "home": "Ana Sayfa", "about": "Hakkımızda", "contact": "İletişim" },
  "hero": {
    "title": "Geleceği Birlikte İnşa Ediyoruz",
    "subtitle": "Modern çözümlerle işinizi büyütün",
    "cta": "Hemen Başlayın"
  },
  "auth": {
    "login": "Giriş Yap",
    "register": "Kayıt Ol",
    "email": "E-posta",
    "password": "Şifre",
    "forgotPassword": "Şifremi Unuttum",
    "welcomeBack": "Tekrar hoş geldiniz, {name}!"
  }
}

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

### Tarih & Sayı Formatlama
```typescript
import { useFormatter } from 'next-intl';

function PriceDisplay({ amount, date }: { amount: number; date: Date }) {
  const format = useFormatter();
  return (
    <div>
      <span>{format.number(amount, { style: 'currency', currency: 'TRY' })}</span>
      <time>{format.dateTime(date, { dateStyle: 'long' })}</time>
      <span>{format.relativeTime(date)}</span>
    </div>
  );
}
```

### RTL Desteği
```css
/* Otomatik RTL */
[dir="rtl"] { text-align: right; }

/* Logical properties (RTL-safe) */
.card {
  margin-inline-start: 1rem;  /* LTR: margin-left, RTL: margin-right */
  padding-inline-end: 1rem;   /* LTR: padding-right, RTL: padding-left */
  border-inline-start: 3px solid blue;
}

/* Flexbox RTL */
.nav { display: flex; gap: 1rem; }
/* flex-direction otomatik olarak RTL'de tersine döner */
```

### Dil Seçici Component
```typescript
'use client';
import { useLocale } from 'next-intl';
import { useRouter, usePathname } from 'next/navigation';

const languages = [
  { code: 'tr', name: 'Türkçe', flag: '🇹🇷' },
  { code: 'en', name: 'English', flag: '🇬🇧' },
  { code: 'de', name: 'Deutsch', flag: '🇩🇪' },
  { code: 'ar', name: 'العربية', flag: '🇸🇦', dir: 'rtl' },
];

function LanguageSwitcher() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();

  const switchLocale = (newLocale: string) => {
    router.push(pathname.replace(`/${locale}`, `/${newLocale}`));
  };

  return (
    <select value={locale} onChange={(e) => switchLocale(e.target.value)}>
      {languages.map(lang => (
        <option key={lang.code} value={lang.code}>{lang.flag} {lang.name}</option>
      ))}
    </select>
  );
}
```

## Çeviri Yönetimi Best Practices
- Anahtar isimlendirme: `section.element.state` formatı
- ICU message format kullan: plurals, select, number
- Çeviri dosyalarını namespace'lere böl
- Eksik çeviri fallback stratejisi belirle
- Çeviri anahtarlarını otomatik tespit eden tool kullan

## Referanslar
- [next-intl](https://next-intl-docs.vercel.app/)
- [ICU Message Format](https://unicode-org.github.io/icu/userguide/format_parse/messages/)
- [MDN: Intl API](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl)
