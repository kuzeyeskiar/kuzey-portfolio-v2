---
name: gsap-animations
description: GSAP (GreenSock) ile profesyonel scroll animasyonları, timeline'lar ve complex motion sequences
---

# GSAP Animations Skill

GSAP ile profesyonel web animasyonları, ScrollTrigger, timeline orchestration ve motion design.

## Kurulum & Import

```bash
npm install gsap @gsap/react
```

```typescript
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { TextPlugin } from 'gsap/TextPlugin';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger, TextPlugin);
```

## Core Animation Patterns

### Hero Section Reveal
```typescript
function HeroAnimation() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    
    tl.from('.hero-title span', {
      y: 120, opacity: 0, duration: 1,
      stagger: 0.08, skewY: 7,
    })
    .from('.hero-subtitle', { y: 40, opacity: 0, duration: 0.8 }, '-=0.5')
    .from('.hero-cta', { scale: 0.8, opacity: 0, duration: 0.6 }, '-=0.3')
    .from('.hero-image', { x: 100, opacity: 0, duration: 1, ease: 'power2.out' }, '-=0.8')
    .from('.hero-badge', { scale: 0, rotation: -180, duration: 0.5, ease: 'back.out(1.7)' }, '-=0.3');
  }, { scope: containerRef });

  return <div ref={containerRef}>...</div>;
}
```

### Scroll-Triggered Sections
```typescript
useGSAP(() => {
  // Stagger cards on scroll
  gsap.utils.toArray('.feature-card').forEach((card, i) => {
    gsap.from(card as Element, {
      scrollTrigger: {
        trigger: card as Element,
        start: 'top 85%',
        toggleActions: 'play none none reverse',
      },
      y: 60, opacity: 0, duration: 0.8,
      delay: i * 0.1,
      ease: 'power2.out',
    });
  });

  // Parallax background
  gsap.to('.parallax-bg', {
    scrollTrigger: { trigger: '.parallax-section', start: 'top bottom', end: 'bottom top', scrub: 1 },
    y: -200,
  });

  // Counter animation
  gsap.utils.toArray('.stat-number').forEach((el) => {
    const target = parseInt((el as HTMLElement).dataset.value || '0');
    gsap.from(el as Element, {
      scrollTrigger: { trigger: el as Element, start: 'top 80%' },
      textContent: 0, duration: 2, ease: 'power1.out',
      snap: { textContent: 1 },
      modifiers: { textContent: (v) => Math.round(parseFloat(v)).toLocaleString('tr-TR') },
    });
  });
});
```

### Horizontal Scroll Section
```typescript
useGSAP(() => {
  const panels = gsap.utils.toArray('.h-panel');
  const container = document.querySelector('.h-container') as HTMLElement;
  
  gsap.to(panels, {
    xPercent: -100 * (panels.length - 1),
    ease: 'none',
    scrollTrigger: {
      trigger: container,
      pin: true,
      scrub: 1,
      snap: 1 / (panels.length - 1),
      end: () => `+=${container.scrollWidth}`,
    },
  });
});
```

### Text Reveal Effects
```typescript
// Character-by-character typing
gsap.to('.typewriter', {
  text: { value: 'Bu metin karakter karakter yazılacak.' },
  duration: 3,
  ease: 'none',
});

// Line reveal with clip-path
gsap.from('.reveal-text', {
  scrollTrigger: { trigger: '.reveal-text', start: 'top 80%' },
  clipPath: 'inset(0 100% 0 0)',
  duration: 1.2,
  ease: 'power3.inOut',
});

// Split text animation (manual)
function splitText(element: HTMLElement) {
  const text = element.textContent || '';
  element.innerHTML = text.split('').map(char =>
    char === ' ' ? ' ' : `<span class="char">${char}</span>`
  ).join('');
  return element.querySelectorAll('.char');
}
```

### Magnetic Button Effect
```typescript
function MagneticButton({ children }: { children: ReactNode }) {
  const buttonRef = useRef<HTMLButtonElement>(null);

  useGSAP(() => {
    const btn = buttonRef.current!;
    
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      gsap.to(btn, { x: x * 0.3, y: y * 0.3, duration: 0.3, ease: 'power2.out' });
    });

    btn.addEventListener('mouseleave', () => {
      gsap.to(btn, { x: 0, y: 0, duration: 0.5, ease: 'elastic.out(1, 0.3)' });
    });
  });

  return <button ref={buttonRef}>{children}</button>;
}
```

## Performance Tips
- Sadece `transform` ve `opacity` animate et (hardware accelerated)
- `will-change` kullanma — GSAP otomatik optimize eder
- Mobile'da `ScrollTrigger.matchMedia` ile animasyonları basitleştir
- `gsap.ticker.lagSmoothing(0)` ile frame drop'ları handle et
- Cleanup: `useGSAP` otomatik yapar, yoksa `ScrollTrigger.kill()` kullan

## Referanslar
- [GSAP Documentation](https://gsap.com/docs/v3/)
- [ScrollTrigger Demos](https://gsap.com/scroll/)
- [GSAP Ease Visualizer](https://gsap.com/docs/v3/Eases/)
