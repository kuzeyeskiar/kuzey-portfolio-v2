---
name: brand-identity
description: Kapsamlı marka kimliği tasarımı - logo, renk paleti, tipografi, brand voice ve marka rehberi
---

# Brand Identity Skill

Profesyonel marka kimliği oluşturma, logo tasarımı, renk paleti, tipografi ve brand guidelines.

## Logo Tasarım İlkeleri

### Logo Türleri
1. **Wordmark** — Sadece tipografi (Google, Coca-Cola)
2. **Lettermark** — Kısaltma/baş harfler (IBM, HBO)
3. **Brandmark** — Sadece simge (Apple, Nike)
4. **Combination** — Simge + tipografi (Adidas, Burger King)
5. **Emblem** — Çerçeve içinde (Starbucks, BMW)

### SVG Logo Şablonu
```html
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 60" width="200" height="60">
  <defs>
    <linearGradient id="brandGradient" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" style="stop-color:#6366f1"/>
      <stop offset="100%" style="stop-color:#8b5cf6"/>
    </linearGradient>
  </defs>
  <!-- Icon -->
  <circle cx="25" cy="30" r="18" fill="url(#brandGradient)"/>
  <!-- Wordmark -->
  <text x="55" y="37" font-family="Inter, sans-serif" font-weight="700" font-size="24" fill="#1a1a2e">
    BrandName
  </text>
</svg>
```

### Logo Clear Space & Minimum Size
```css
/* Minimum boyutlar */
.logo-full   { min-width: 120px; } /* Tam logo */
.logo-icon   { min-width: 32px; }  /* Sadece ikon */
.logo-favicon { width: 16px; height: 16px; } /* Favicon */

/* Clear space: Logo yüksekliğinin %25'i kadar boşluk */
.logo-container {
  padding: calc(var(--logo-height) * 0.25);
}
```

## Renk Paleti Sistemi

### Renk Psikolojisi
| Renk | Çağrışım | Sektör |
|------|----------|--------|
| Mavi | Güven, profesyonellik | Fintech, kurumsal |
| Yeşil | Doğa, büyüme, sağlık | Eco, sağlık, finans |
| Mor | Premium, yaratıcılık | Lüks, teknoloji |
| Turuncu | Enerji, sıcaklık | Food, eğlence |
| Kırmızı | Tutku, aciliyet | Food, entertainment |
| Siyah | Lüks, sofistike | Moda, lüks |

### HSL Tabanlı Renk Sistemi
```css
:root {
  /* Primary — Marka ana rengi */
  --primary-50:  hsl(245, 80%, 97%);
  --primary-100: hsl(245, 75%, 93%);
  --primary-200: hsl(245, 70%, 85%);
  --primary-300: hsl(245, 65%, 75%);
  --primary-400: hsl(245, 60%, 65%);
  --primary-500: hsl(245, 58%, 55%);  /* Ana renk */
  --primary-600: hsl(245, 55%, 48%);
  --primary-700: hsl(245, 52%, 40%);
  --primary-800: hsl(245, 50%, 32%);
  --primary-900: hsl(245, 48%, 24%);

  /* Neutral — Gri tonları */
  --neutral-50:  hsl(220, 15%, 97%);
  --neutral-100: hsl(220, 12%, 93%);
  --neutral-200: hsl(220, 10%, 85%);
  --neutral-300: hsl(220, 8%, 70%);
  --neutral-400: hsl(220, 6%, 55%);
  --neutral-500: hsl(220, 5%, 42%);
  --neutral-600: hsl(220, 6%, 32%);
  --neutral-700: hsl(220, 8%, 22%);
  --neutral-800: hsl(220, 12%, 14%);
  --neutral-900: hsl(220, 18%, 8%);

  /* Semantic — Durum renkleri */
  --success: hsl(152, 60%, 45%);
  --warning: hsl(38, 95%, 55%);
  --error:   hsl(0, 75%, 55%);
  --info:    hsl(210, 80%, 55%);
}
```

## Tipografi Sistemi

### Font Eşleştirme Kuralları
```
Heading + Body kombinasyonları:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Modern:    Inter + Inter
Elegant:   Playfair Display + Source Sans Pro
Technical: JetBrains Mono + Inter
Creative:  Clash Display + Satoshi
Corporate: Outfit + Work Sans
Editorial: Fraunces + Commissioner
```

### Type Scale (1.25 ratio — Major Third)
```css
:root {
  --text-xs:   0.64rem;   /* 10.24px */
  --text-sm:   0.8rem;    /* 12.8px */
  --text-base: 1rem;      /* 16px */
  --text-md:   1.25rem;   /* 20px */
  --text-lg:   1.563rem;  /* 25px */
  --text-xl:   1.953rem;  /* 31.25px */
  --text-2xl:  2.441rem;  /* 39px */
  --text-3xl:  3.052rem;  /* 48.8px */
  --text-4xl:  3.815rem;  /* 61px */

  /* Line heights */
  --leading-tight:  1.2;
  --leading-normal: 1.5;
  --leading-relaxed: 1.75;

  /* Letter spacing */
  --tracking-tight:  -0.02em;
  --tracking-normal: 0;
  --tracking-wide:   0.05em;
  --tracking-wider:  0.1em;
}

h1 { font-size: var(--text-4xl); line-height: var(--leading-tight); letter-spacing: var(--tracking-tight); }
h2 { font-size: var(--text-3xl); line-height: var(--leading-tight); }
h3 { font-size: var(--text-2xl); line-height: var(--leading-tight); }
h4 { font-size: var(--text-xl); }
h5 { font-size: var(--text-lg); }
p  { font-size: var(--text-base); line-height: var(--leading-normal); }
```

## Brand Voice & Tone

### Voice Attributes Matrix
```
Profesyonel ama samimi
━━━━━━━━━━━━━━━━━━━━━
✅ "Size nasıl yardımcı olabiliriz?"
❌ "Hemen alın, kaçırmayın!!!"

Bilgilendirici ama sade
━━━━━━━━━━━━━━━━━━━━━
✅ "Bu özellik verilerinizi otomatik yedekler"
❌ "Teknolojik altyapımızın sağladığı redundancy..."

Güven veren ama kibirli değil
━━━━━━━━━━━━━━━━━━━━━━━━━━━
✅ "10 yıllık deneyimimizle yanınızdayız"
❌ "Piyasanın tartışmasız lideri"
```

## Brand Guidelines Dokümanı Yapısı
1. Marka Hikayesi & Misyon
2. Logo Kullanımı & Varyasyonları
3. Renk Paleti & Kullanım Kuralları
4. Tipografi & Font Hiyerarşisi
5. Fotoğraf & İllüstrasyon Stili
6. İkonografi
7. Spacing & Grid Sistemi
8. UI Component Stilleri
9. Brand Voice & Tone
10. Yanlış Kullanım Örnekleri (Do's & Don'ts)

## Referanslar
- [Brand Style Guide Examples](https://brandingstyleguides.com/)
- [Google Fonts](https://fonts.google.com/)
- [Coolors Palette Generator](https://coolors.co/)
