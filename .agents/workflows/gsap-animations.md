---
description: GSAP Animasyonları - GreenSock ile profesyonel scroll animasyonları, timeline'lar ve complex motion sequences
---

# GSAP Animasyonları

GSAP (GreenSock Animation Platform) ile profesyonel web animasyonları oluşturma workflow'u.

## Adımlar

### 1. Kurulum
// turbo
```bash
npm install gsap
```

### 2. Temel Animasyonlar
```javascript
import gsap from 'gsap';

// Tween types
gsap.to('.box', { x: 200, duration: 1, ease: 'power2.out' });      // TO
gsap.from('.box', { opacity: 0, y: 50, duration: 0.8 });            // FROM
gsap.fromTo('.box', { opacity: 0 }, { opacity: 1, duration: 0.5 }); // FROM-TO
gsap.set('.box', { x: 0, y: 0 });                                    // SET (instant)
```

### 3. Easing Fonksiyonları
```javascript
// Built-in eases
'none'           // Linear
'power1.out'     // Subtle deceleration
'power2.out'     // Smooth deceleration (most natural)
'power3.out'     // Strong deceleration
'power4.out'     // Very strong deceleration
'back.out(1.7)'  // Overshoot (bounce back)
'elastic.out(1, 0.3)' // Elastic spring
'bounce.out'     // Bouncing ball
'expo.out'       // Exponential
'circ.out'       // Circular

// Custom ease
CustomEase.create('myEase', 'M0,0 C0.126,0.382 0.282,1.567 0.5,1 0.718,0.432 0.818,0.69 1,1');
```

### 4. Timeline (Sequence)
```javascript
const tl = gsap.timeline({
  defaults: { duration: 0.6, ease: 'power2.out' },
});

tl.from('.hero-title', { opacity: 0, y: 60 })
  .from('.hero-subtitle', { opacity: 0, y: 40 }, '-=0.3')     // 0.3s overlap
  .from('.hero-cta', { opacity: 0, scale: 0.8 }, '-=0.2')
  .from('.hero-image', { opacity: 0, x: 80 }, '-=0.4')
  .from('.feature-card', {
    opacity: 0,
    y: 40,
    stagger: 0.15,                                              // Staggered children
  }, '-=0.2');

// Timeline control
tl.play();
tl.pause();
tl.reverse();
tl.seek(1.5);    // Jump to 1.5 seconds
tl.progress(0.5); // Jump to 50%
```

### 5. ScrollTrigger
```javascript
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);

// Basic scroll-triggered animation
gsap.from('.section', {
  scrollTrigger: {
    trigger: '.section',
    start: 'top 80%',      // trigger top hits 80% of viewport
    end: 'bottom 20%',
    toggleActions: 'play none none reverse',
    // markers: true,       // Debug markers
  },
  opacity: 0,
  y: 60,
  duration: 1,
});

// Scrub (scroll-linked) animation
gsap.to('.parallax-bg', {
  scrollTrigger: {
    trigger: '.parallax-section',
    start: 'top bottom',
    end: 'bottom top',
    scrub: 1,              // Smooth scrub (1 second)
  },
  y: -200,
});

// Pin section
gsap.to('.horizontal-panels', {
  x: () => -(document.querySelector('.horizontal-panels').scrollWidth - window.innerWidth),
  scrollTrigger: {
    trigger: '.horizontal-container',
    start: 'top top',
    end: () => `+=${document.querySelector('.horizontal-panels').scrollWidth}`,
    pin: true,
    scrub: 1,
    snap: 1 / (panels.length - 1), // Snap to panels
  },
});
```

### 6. Stagger Animasyonları
```javascript
// Grid reveal
gsap.from('.grid-item', {
  scrollTrigger: { trigger: '.grid', start: 'top 80%' },
  opacity: 0,
  y: 40,
  scale: 0.9,
  duration: 0.6,
  stagger: {
    each: 0.1,
    grid: [4, 3],        // Grid layout
    from: 'center',       // Start from center
    axis: 'y',
  },
});

// Text split animation
const chars = new SplitText('.headline', { type: 'chars' }).chars;
gsap.from(chars, {
  opacity: 0,
  y: 20,
  rotationX: -90,
  stagger: 0.02,
  duration: 0.5,
  ease: 'back.out(1.7)',
});
```

### 7. SVG Animasyonları
```javascript
// Draw SVG path
gsap.from('.svg-path', {
  drawSVG: '0%',
  duration: 2,
  ease: 'power2.inOut',
  stagger: 0.3,
});

// Morph SVG
gsap.to('.shape', {
  morphSVG: '.target-shape',
  duration: 1,
  ease: 'power2.inOut',
});
```

### 8. Scroll-Linked Storytelling
```javascript
// Multi-section narrative
const sections = gsap.utils.toArray('.story-section');
const masterTl = gsap.timeline({
  scrollTrigger: {
    trigger: '.story-container',
    start: 'top top',
    end: `+=${sections.length * 100}%`,
    pin: true,
    scrub: 1,
  },
});

sections.forEach((section, i) => {
  if (i > 0) {
    masterTl.from(section, { opacity: 0, yPercent: 100 });
  }
  masterTl.to(section, { opacity: 1, duration: 0.5 });
  if (i < sections.length - 1) {
    masterTl.to(section, { opacity: 0, yPercent: -100 });
  }
});
```

### 9. React Integration
```typescript
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';

function AnimatedComponent() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.from('.item', {
      opacity: 0,
      y: 40,
      stagger: 0.1,
      duration: 0.6,
    });
  }, { scope: containerRef }); // Scope animations to container

  return <div ref={containerRef}>...</div>;
}
```

### 10. Performance Tips
- Sadece transform ve opacity animate et
- will-change kullanmaktan kaçın (GSAP otomatik yönetir)
- ScrollTrigger.refresh() layout değişikliğinden sonra çağır
- LazyLoad ile sayfa dışı animasyonları ertelere
- `gsap.ticker` ile custom render loop
- Mobile'da `matchMedia` ile animasyonları kaldır/basitleştir
