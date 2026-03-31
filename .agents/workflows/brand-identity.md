---
description: Brand Identity - Kapsamlı marka kimliği tasarımı (logo, renk, tipografi, rehber)
---

# Brand Identity Tasarımı

Profesyonel marka kimliği oluşturma ve brand guideline dokümanı hazırlama workflow'u.

## Adımlar

### 1. Marka Araştırması
- Markanın misyonu, vizyonu ve değerleri
- Hedef kitle analizi (demografik + psikografik)
- Rakip analizi (5-10 rakip)
- SWOT analizi
- Marka arşetipi belirleme (Creator, Explorer, Sage, vb.)
- Marka ses tonu (professional, playful, luxurious, friendly, vb.)

### 2. Mood Board
- Renk ilham kaynakları (doğa, sanat, mimari)
- Tipografi ilhamları
- Fotoğraf stili tercihleri
- Doku ve pattern örnekleri
- Referans markalar
- `generate_image` ile mood board görselleri oluştur

### 3. Logo Tasarımı
- **Logomark**: Simge/ikon versiyon
- **Logotype**: Yazı tipi versiyon
- **Combination Mark**: İkon + yazı birleşimi
- Varyasyonlar:
  - Horizontal layout
  - Vertical/Stacked layout
  - Icon only (favicon)
  - Monochrome (siyah/beyaz)
  - Reversed (koyu zemin)
- SVG formatında çıktı

### 4. Renk Paleti
- **Primary Color**: Ana marka rengi + 5 tint/shade
- **Secondary Color**: Destekleyici renk + tonları
- **Accent Color**: Vurgu rengi (CTA, highlight)
- **Neutral Palette**: 10 tonlu gri skalası
- **Semantic Colors**: Success, Warning, Error, Info
- Her renk için: HEX, RGB, HSL, CMYK değerleri
- Kontrast oranı kontrolü (WCAG AA)

### 5. Tipografi
- **Heading Font**: Display/serif font seçimi
- **Body Font**: Sans-serif okunabilir font
- **Accent Font**: Özel kullanım (opsiyonel)
- **Monospace**: Kod/teknik içerik
- Type scale tanımı
- Font pairing kuralları
- Google Fonts linkler

### 6. İkonografi
- İkon stili (outline, filled, duotone)
- İkon kütüphanesi seçimi
- Custom ikon ihtiyaçları
- Boyut standartları

### 7. Fotoğraf & Görsel Stili
- Fotoğraf filtre/renk tonu
- Composition kuralları
- Overlay/gradient kullanımı
- İllüstrasyon stili (varsa)
- Do's and Don'ts

### 8. Brand Guidelines Dokümanı
24+ sayfalık kapsamlı rehber:
1. Kapak
2. İçindekiler
3. Marka Hikayesi
4. Misyon & Vizyon
5. Marka Değerleri
6. Logo - Ana versiyonlar
7. Logo - Varyasyonlar
8. Logo - Clear space & minimum boyut
9. Logo - Yanlış kullanımlar
10. Renk paleti - Primary
11. Renk paleti - Secondary & Accent
12. Renk paleti - Uygulama örnekleri
13. Tipografi - Font ailesi
14. Tipografi - Hiyerarşi & kullanım
15. İkonografi
16. Fotoğraf stili
17. Grafik elemanlar & pattern
18. Sosyal medya uygulamaları
19. Kartvizit tasarımı
20. Dijital uygulamalar (web, email)
21. Basılı uygulamalar
22. Brand voice & tone
23. Marka kelimeleri (do's & don'ts)
24. İletişim bilgileri

### 9. Digital Assets Çıktıları
```
/brand-assets/
├── logo/
│   ├── svg/
│   ├── png/ (1x, 2x, 3x)
│   └── favicon/ (16, 32, 48, 192, 512)
├── colors/
│   └── color-palette.json
├── typography/
│   └── font-files/
├── icons/
├── patterns/
├── social-media/
│   ├── profile-pictures/
│   └── cover-images/
└── guidelines/
    └── brand-guidelines.pdf
```

### 10. Web Implementasyonu
- CSS custom properties olarak tüm brand token'ları
- Favicon ve app icon seti
- OpenGraph images
- Email signature template
- Social media templates
