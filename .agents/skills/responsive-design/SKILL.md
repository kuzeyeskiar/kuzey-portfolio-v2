---
name: responsive-design
description: Mobile-first responsive tasarÄ±m, breakpoint stratejisi ve adaptif layoutlar
---

# Responsive Web Design Skill

## Breakpoint Stratejisi
```css
/* Mobile First approach */
/* Base: 0-639px (Mobile) */
/* sm: 640px+ (Large Mobile) */
/* md: 768px+ (Tablet) */
/* lg: 1024px+ (Desktop) */
/* xl: 1280px+ (Large Desktop) */
/* 2xl: 1536px+ (Ultra Wide) */

@media (min-width: 640px) { /* sm */ }
@media (min-width: 768px) { /* md */ }
@media (min-width: 1024px) { /* lg */ }
@media (min-width: 1280px) { /* xl */ }
```

## Fluid Typography
```css
/* clamp(min, preferred, max) */
h1 { font-size: clamp(2rem, 5vw, 4rem); }
h2 { font-size: clamp(1.5rem, 3.5vw, 2.5rem); }
p  { font-size: clamp(0.875rem, 1.5vw, 1.125rem); }

/* Fluid spacing */
.section { padding: clamp(2rem, 6vw, 6rem) clamp(1rem, 4vw, 4rem); }
```

## Responsive Grid
```css
/* Auto-fit responsive grid */
.grid-auto { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(300px, 100%), 1fr)); gap: 1.5rem; }

/* Manual responsive grid */
.grid-responsive {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1rem;
}
@media (min-width: 768px) { .grid-responsive { grid-template-columns: repeat(2, 1fr); gap: 1.5rem; } }
@media (min-width: 1024px) { .grid-responsive { grid-template-columns: repeat(3, 1fr); gap: 2rem; } }
```

## Container Queries
```css
.card-container { container-type: inline-size; }

@container (min-width: 400px) {
  .card { flex-direction: row; }
  .card-image { width: 40%; }
}
@container (min-width: 600px) {
  .card { gap: 2rem; }
}
```

## Responsive Images
```html
<picture>
  <source media="(max-width: 639px)" srcset="hero-mobile.webp" />
  <source media="(max-width: 1023px)" srcset="hero-tablet.webp" />
  <img src="hero-desktop.webp" alt="Hero" loading="lazy" decoding="async" />
</picture>
```

## Mobile Navigation
```css
.nav-links {
  display: none;
  position: fixed; inset: 0; background: rgba(0,0,0,0.95);
  flex-direction: column; align-items: center; justify-content: center; gap: 2rem;
  z-index: 1000;
}
.nav-links.active { display: flex; }

@media (min-width: 768px) {
  .nav-links { display: flex !important; position: static; flex-direction: row; background: none; }
  .hamburger { display: none; }
}
```

## Touch-Friendly Design
```css
/* Minimum touch target: 44x44px */
button, a, input, select { min-height: 44px; min-width: 44px; }

/* Avoid hover-dependent interactions on mobile */
@media (hover: none) {
  .tooltip:hover .tooltip-text { display: none; }
}
```

## Referanslar
- [Responsive Design Patterns](https://www.patterns.dev/posts/responsive-design/)
- [CSS Container Queries](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_containment/Container_queries)
