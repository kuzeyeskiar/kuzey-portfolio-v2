---
description: Responsive Web Design - Mobile-first responsive tasarım, breakpoint stratejisi ve adaptif layoutlar
---

# Responsive Web Design

Tüm cihazlarda mükemmel görünen responsive web tasarımları oluşturma workflow'u.

## Adımlar

### 1. Mobile-First Strateji
- Önce mobil tasarımı oluştur (320px başlangıç)
- Progressive enhancement ile büyük ekranlara genişlet
- Content-first yaklaşım: İçerik öncelikli layout

### 2. Breakpoint Sistemi
```css
/* Mobile First Breakpoints */
/* Base: 0-639px (Mobile) */
/* sm: 640px+ (Large Mobile / Small Tablet) */
/* md: 768px+ (Tablet) */
/* lg: 1024px+ (Laptop) */
/* xl: 1280px+ (Desktop) */
/* 2xl: 1536px+ (Large Desktop) */

@media (min-width: 640px) { /* sm */ }
@media (min-width: 768px) { /* md */ }
@media (min-width: 1024px) { /* lg */ }
@media (min-width: 1280px) { /* xl */ }
@media (min-width: 1536px) { /* 2xl */ }
```

### 3. Fluid Typography
```css
/* clamp() ile fluid font-size */
h1 { font-size: clamp(2rem, 5vw, 4rem); }
h2 { font-size: clamp(1.5rem, 4vw, 3rem); }
h3 { font-size: clamp(1.25rem, 3vw, 2rem); }
p  { font-size: clamp(0.875rem, 2vw, 1.125rem); }
```

### 4. Fluid Spacing
```css
/* clamp() ile fluid spacing */
.section {
  padding: clamp(2rem, 5vw, 6rem) clamp(1rem, 3vw, 4rem);
}
.container {
  max-width: 1280px;
  margin: 0 auto;
  padding: 0 clamp(1rem, 3vw, 2rem);
}
```

### 5. Grid Layouts
```css
/* Auto-fit responsive grid */
.grid-auto {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(300px, 100%), 1fr));
  gap: clamp(1rem, 3vw, 2rem);
}

/* Explicit responsive grid */
.grid-responsive {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.5rem;
}
@media (min-width: 768px) {
  .grid-responsive {
    grid-template-columns: repeat(2, 1fr);
  }
}
@media (min-width: 1024px) {
  .grid-responsive {
    grid-template-columns: repeat(3, 1fr);
  }
}
```

### 6. Flexbox Patterns
```css
/* Responsive flex wrap */
.flex-responsive {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
}
.flex-responsive > * {
  flex: 1 1 300px;
}

/* Navigation pattern */
.nav {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}
@media (min-width: 768px) {
  .nav {
    flex-direction: row;
    align-items: center;
    gap: 2rem;
  }
}
```

### 7. Responsive Images
```css
img {
  max-width: 100%;
  height: auto;
  display: block;
}

/* Art direction ile responsive images */
picture {
  display: block;
}
```
```html
<picture>
  <source media="(min-width: 1024px)" srcset="hero-desktop.webp">
  <source media="(min-width: 768px)" srcset="hero-tablet.webp">
  <img src="hero-mobile.webp" alt="Hero" loading="lazy">
</picture>
```

### 8. Responsive Navigation
```css
/* Mobile: Hamburger menu */
.nav-toggle { display: block; }
.nav-links { display: none; }
.nav-links.active {
  display: flex;
  flex-direction: column;
  position: fixed;
  inset: 0;
  background: rgba(0,0,0,0.95);
  z-index: 100;
  justify-content: center;
  align-items: center;
}

/* Desktop: Horizontal nav */
@media (min-width: 1024px) {
  .nav-toggle { display: none; }
  .nav-links {
    display: flex;
    flex-direction: row;
    gap: 2rem;
  }
}
```

### 9. Responsive Tables
```css
/* Scroll pattern */
.table-container {
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
}

/* Card pattern (mobile) */
@media (max-width: 767px) {
  table, thead, tbody, th, td, tr {
    display: block;
  }
  thead { display: none; }
  td {
    padding-left: 50%;
    position: relative;
  }
  td::before {
    content: attr(data-label);
    position: absolute;
    left: 1rem;
    font-weight: 600;
  }
}
```

### 10. Touch Optimization
```css
/* Touch-friendly sizes */
button, a, input, select {
  min-height: 44px;
  min-width: 44px;
}

/* Tap highlight */
button {
  -webkit-tap-highlight-color: transparent;
  touch-action: manipulation;
}

/* Hover only on hover-capable devices */
@media (hover: hover) {
  .card:hover { transform: translateY(-4px); }
}
```

### 11. Container Queries
```css
/* Modern container queries */
.card-container {
  container-type: inline-size;
  container-name: card;
}

@container card (min-width: 400px) {
  .card {
    display: grid;
    grid-template-columns: 200px 1fr;
  }
}
```

### 12. Test Checklist
- [ ] iPhone SE (375px)
- [ ] iPhone 14 Pro (393px)
- [ ] iPad Mini (768px)
- [ ] iPad Pro (1024px)
- [ ] Laptop (1366px)
- [ ] Desktop (1920px)
- [ ] Ultra-wide (2560px)
- [ ] Landscape orientations
- [ ] Touch interactions
- [ ] Keyboard navigation
