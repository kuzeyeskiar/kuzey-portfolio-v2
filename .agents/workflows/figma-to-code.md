---
description: Figma-to-Code - Figma tasarımını pixel-perfect koda çevirme workflow'u
---

# Figma-to-Code Conversion

Figma tasarımını pixel-perfect, production-ready koda çevirme workflow'u.

## Adımlar

### 1. Tasarım Analizi
- Figma dosyasını incele (frame'ler, component'ler, variants)
- Auto Layout yapısını anla → Flexbox/Grid mapping
- Design token'ları çıkar (renkler, fontlar, spacing)
- Component hiyerarşisini belirle
- Responsive davranışları not et
- Animasyon/interaction notlarını oku

### 2. Design Token Extraction
```css
:root {
  /* Figma'dan çıkarılan tokenlar */
  --color-primary: #6366f1;
  --color-secondary: #8b5cf6;
  --font-heading: 'Inter', sans-serif;
  --font-body: 'Inter', sans-serif;
  --radius-sm: 4px;
  --radius-md: 8px;
  --radius-lg: 16px;
  --shadow-card: 0 4px 6px -1px rgba(0,0,0,0.1);
}
```

### 3. Layout Mapping
```
Figma Auto Layout → CSS
─────────────────────────
Direction: Horizontal → flex-direction: row
Direction: Vertical → flex-direction: column
Gap: 16 → gap: 16px
Padding: 24 → padding: 24px
Alignment: Center → align-items: center
Distribution: Space Between → justify-content: space-between
Fill Container → flex: 1
Hug Contents → width: fit-content
Fixed Width → width: 320px
```

### 4. Component Çevirisi
- Her Figma component → React component
- Variants → Props/CSS classes
- Auto Layout → Flexbox
- Constraints → Position/sizing
- Effects → CSS shadows, blur, gradients

### 5. Responsive Mapping
```
Figma Frame Widths → CSS Breakpoints
───────────────────────────────────
Mobile (375px) → max-width: 639px
Tablet (768px) → min-width: 640px
Desktop (1440px) → min-width: 1024px
```

### 6. Asset Export
- SVG ikonları (optimize edilmiş)
- Raster images (WebP format, 1x/2x)
- Lottie animasyonları (varsa)
- Font dosyaları

### 7. Pixel Perfection Kontrolü
- Browser DevTools ile overlay karşılaştırma
- Spacing doğrulama
- Font rendering kontrolü
- Color accuracy
- Responsive breakpoint geçişleri

### 8. Handoff Checklist
- [ ] Tüm component'ler kodlandı
- [ ] Responsive davranışlar uygulandı
- [ ] Hover/Focus/Active state'ler
- [ ] Loading state'ler
- [ ] Error state'ler
- [ ] Empty state'ler
- [ ] Animation/transition'lar
- [ ] Pixel-perfect doğrulandı
