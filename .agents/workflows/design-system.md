---
description: UI/UX Design System - Kapsamlı design system ve component library oluşturma
---

# UI/UX Design System Oluşturma

Profesyonel seviyede, tutarlı ve ölçeklenebilir bir design system oluşturma workflow'u.

## Adımlar

### 1. Marka Analizi
- Marka değerlerini ve kişiliğini analiz et
- Hedef kitle demografisi ve tercihleri
- Rakip analizi (en az 5 benchmark)
- Mood board oluştur

### 2. Renk Sistemi
- **Primary Colors**: Ana marka renkleri (3-5 ton)
- **Secondary Colors**: Destekleyici renkler
- **Neutral Colors**: Gri skalası (50-950 arası 10 ton)
- **Semantic Colors**: Success (#10B981), Warning (#F59E0B), Error (#EF4444), Info (#3B82F6)
- **Surface Colors**: Background, card, overlay tonları
- Dark mode varyantları

```css
:root {
  --color-primary-50: hsl(220, 100%, 97%);
  --color-primary-100: hsl(220, 95%, 93%);
  --color-primary-500: hsl(220, 90%, 56%);
  --color-primary-900: hsl(220, 85%, 18%);
}
```

### 3. Tipografi Sistemi
- Font aileleri seçimi (Heading, Body, Mono)
- Type scale tanımı (modular scale 1.25 veya 1.333)
- Font weight'ler: 400 (Regular), 500 (Medium), 600 (SemiBold), 700 (Bold)
- Line-height değerleri: tight (1.25), normal (1.5), relaxed (1.75)
- Letter-spacing ayarları

```css
--font-size-xs: 0.75rem;    /* 12px */
--font-size-sm: 0.875rem;   /* 14px */
--font-size-base: 1rem;     /* 16px */
--font-size-lg: 1.125rem;   /* 18px */
--font-size-xl: 1.25rem;    /* 20px */
--font-size-2xl: 1.5rem;    /* 24px */
--font-size-3xl: 1.875rem;  /* 30px */
--font-size-4xl: 2.25rem;   /* 36px */
--font-size-5xl: 3rem;      /* 48px */
```

### 4. Spacing Sistemi
- 4px grid base unit
- Spacing scale: 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96, 128

### 5. Border & Radius
- Border widths: 1px, 2px, 4px
- Radius scale: 4px (sm), 8px (md), 12px (lg), 16px (xl), 9999px (full)

### 6. Shadow System
```css
--shadow-sm: 0 1px 2px rgba(0,0,0,0.05);
--shadow-md: 0 4px 6px -1px rgba(0,0,0,0.1);
--shadow-lg: 0 10px 15px -3px rgba(0,0,0,0.1);
--shadow-xl: 0 20px 25px -5px rgba(0,0,0,0.1);
--shadow-inner: inset 0 2px 4px rgba(0,0,0,0.06);
```

### 7. Component Library
Her component için: default, hover, focus, active, disabled state'leri
- **Button**: Primary, Secondary, Ghost, Outline, Danger – sm/md/lg boyutları
- **Input**: Text, Password, Email, Number, Textarea, Select
- **Card**: Default, Interactive, Featured, Pricing
- **Modal**: Dialog, Confirmation, Full-screen
- **Toast/Notification**: Success, Error, Warning, Info
- **Badge**: Status, Count, Label
- **Avatar**: Image, Initials, Group
- **Tabs**: Horizontal, Vertical, Pill
- **Dropdown**: Menu, Select, Multi-select
- **Table**: Sortable, Filterable, Paginated
- **Navigation**: Navbar, Sidebar, Breadcrumb, Pagination

### 8. İkon Sistemi
- İkon kütüphanesi seçimi (Lucide, Phosphor, Heroicons)
- Boyut standartları: 16px, 20px, 24px, 32px
- Renk inheritance

### 9. Animation Tokens
```css
--transition-fast: 150ms ease;
--transition-normal: 250ms ease;
--transition-slow: 350ms ease;
--ease-in-out: cubic-bezier(0.4, 0, 0.2, 1);
--ease-bounce: cubic-bezier(0.68, -0.55, 0.265, 1.55);
```

### 10. Responsive Breakpoints
```css
--breakpoint-sm: 640px;
--breakpoint-md: 768px;
--breakpoint-lg: 1024px;
--breakpoint-xl: 1280px;
--breakpoint-2xl: 1536px;
```

### 11. Accessibility
- WCAG 2.1 AA uyumluluğu
- Kontrast oranları minimum 4.5:1 (text), 3:1 (large text)
- Focus outline stilleri
- Screen reader desteği
- Keyboard navigation

### 12. Dokümantasyon
- Her token için açıklama ve kullanım örneği
- Do's and Don'ts
- Component usage guidelines
- Responsive behavior açıklamaları
