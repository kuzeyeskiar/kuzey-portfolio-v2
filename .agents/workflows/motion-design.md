---
description: CSS Animasyon & Motion Design - Profesyonel web animasyonları, mikro-etkileşimler ve sayfa geçişleri
---

# CSS Animasyon & Motion Design

Senior motion designer seviyesinde web animasyonları oluşturma workflow'u.

## Adımlar

### 1. Animasyon Stratejisi
- Animasyonun amacını belirle: feedback, guidance, delight, storytelling
- Performance bütçesi: 60fps hedefi
- Reduced motion desteği planla
- Timing ve easing stratejisi

### 2. Micro-Interactions
Kullanıcı etkileşimlerine canlı geri bildirim sağlayan küçük animasyonlar:

```css
/* Button hover ripple effect */
.btn {
  position: relative;
  overflow: hidden;
  transition: transform 200ms ease, box-shadow 200ms ease;
}
.btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 25px rgba(0,0,0,0.15);
}
.btn:active {
  transform: translateY(0);
}

/* Input focus glow */
.input:focus {
  outline: none;
  box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.3);
  border-color: #6366f1;
  transition: all 200ms ease;
}

/* Toggle switch */
.toggle-knob {
  transition: transform 300ms cubic-bezier(0.68, -0.55, 0.265, 1.55);
}

/* Like button heart pop */
@keyframes heartPop {
  0% { transform: scale(1); }
  25% { transform: scale(1.3); }
  50% { transform: scale(0.95); }
  100% { transform: scale(1); }
}
```

### 3. Sayfa Geçişleri (Page Transitions)
```css
/* Fade in up */
@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Slide in from right */
@keyframes slideInRight {
  from {
    opacity: 0;
    transform: translateX(60px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

/* Scale fade */
@keyframes scaleFade {
  from {
    opacity: 0;
    transform: scale(0.95);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}

/* Staggered children */
.stagger-container > * {
  animation: fadeInUp 600ms ease both;
}
.stagger-container > *:nth-child(1) { animation-delay: 0ms; }
.stagger-container > *:nth-child(2) { animation-delay: 100ms; }
.stagger-container > *:nth-child(3) { animation-delay: 200ms; }
.stagger-container > *:nth-child(4) { animation-delay: 300ms; }
```

### 4. Scroll Animasyonları
```javascript
// Intersection Observer ile scroll-triggered animasyonlar
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('animate-in');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

document.querySelectorAll('[data-animate]').forEach(el => observer.observe(el));
```

### 5. Loading Animasyonları
```css
/* Skeleton loader shimmer */
@keyframes shimmer {
  0% { background-position: -200% 0; }
  100% { background-position: 200% 0; }
}
.skeleton {
  background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
  background-size: 200% 100%;
  animation: shimmer 1.5s infinite;
  border-radius: 8px;
}

/* Spinner */
@keyframes spin {
  to { transform: rotate(360deg); }
}
.spinner {
  width: 40px; height: 40px;
  border: 3px solid rgba(99, 102, 241, 0.2);
  border-top-color: #6366f1;
  border-radius: 50%;
  animation: spin 800ms linear infinite;
}

/* Dot pulse loader */
@keyframes dotPulse {
  0%, 80%, 100% { transform: scale(0); opacity: 0; }
  40% { transform: scale(1); opacity: 1; }
}
```

### 6. Parallax Efektleri
```css
.parallax-container {
  perspective: 1000px;
  overflow-y: auto;
}
.parallax-layer-back {
  transform: translateZ(-2px) scale(3);
}
.parallax-layer-front {
  transform: translateZ(0);
}
```

### 7. SVG Animasyonları
```css
/* SVG line draw */
@keyframes drawLine {
  to { stroke-dashoffset: 0; }
}
.svg-draw path {
  stroke-dasharray: 1000;
  stroke-dashoffset: 1000;
  animation: drawLine 2s ease forwards;
}

/* SVG morph (CSS) */
@keyframes morphShape {
  0% { d: path('M10,80 Q95,10 180,80'); }
  50% { d: path('M10,80 Q95,150 180,80'); }
  100% { d: path('M10,80 Q95,10 180,80'); }
}
```

### 8. Glassmorphism & Blur Efektleri
```css
.glass {
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 16px;
  transition: all 300ms ease;
}
.glass:hover {
  background: rgba(255, 255, 255, 0.15);
  transform: translateY(-4px);
  box-shadow: 0 20px 40px rgba(0,0,0,0.15);
}
```

### 9. Text Animasyonları
```css
/* Typewriter effect */
@keyframes typewriter {
  from { width: 0; }
  to { width: 100%; }
}
@keyframes blink {
  50% { border-color: transparent; }
}
.typewriter {
  overflow: hidden;
  white-space: nowrap;
  border-right: 3px solid;
  animation: typewriter 3s steps(40) 1s forwards, blink 750ms step-end infinite;
}

/* Gradient text animation */
@keyframes gradientShift {
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
}
.gradient-text {
  background: linear-gradient(135deg, #6366f1, #ec4899, #6366f1);
  background-size: 200% auto;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  animation: gradientShift 3s ease infinite;
}
```

### 10. Accessibility - Reduced Motion
```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```

### 11. Performance Best Practices
- Sadece `transform` ve `opacity` animate et (GPU-accelerated)
- `will-change` property'sini dikkatli kullan
- `contain: layout` ile paint alanını sınırla
- requestAnimationFrame kullan JS animasyonlarında
- Chrome DevTools Performance paneli ile 60fps doğrula
