---
name: motion-design
description: CSS Animasyon & Motion Design - Profesyonel web animasyonlarÄ± ve mikro-etkileÅŸimler
---

# Motion Design Skill

## CSS Keyframe AnimasyonlarÄ±

```css
/* Fade In Up */
@keyframes fadeInUp {
  from { opacity: 0; transform: translateY(30px); }
  to { opacity: 1; transform: translateY(0); }
}

/* Pulse Glow */
@keyframes pulseGlow {
  0%, 100% { box-shadow: 0 0 20px rgba(99, 102, 241, 0.3); }
  50% { box-shadow: 0 0 40px rgba(99, 102, 241, 0.6); }
}

/* Gradient Shift */
@keyframes gradientShift {
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
}
.animated-gradient {
  background: linear-gradient(-45deg, #6366f1, #8b5cf6, #a78bfa, #6366f1);
  background-size: 400% 400%;
  animation: gradientShift 8s ease infinite;
}

/* Float */
@keyframes float {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-20px); }
}
```

## Micro-Interactions

```css
/* Button ripple */
.btn-ripple { position: relative; overflow: hidden; }
.btn-ripple::after {
  content: ''; position: absolute; inset: 0;
  background: radial-gradient(circle, rgba(255,255,255,0.3) 0%, transparent 70%);
  transform: scale(0); opacity: 0;
  transition: transform 0.5s, opacity 0.3s;
}
.btn-ripple:active::after { transform: scale(2.5); opacity: 1; transition: 0s; }

/* Card tilt on hover */
.tilt-card { transition: transform 0.3s ease; perspective: 1000px; }
.tilt-card:hover { transform: rotateY(5deg) rotateX(5deg) scale(1.02); }

/* Input focus animation */
.input-animated { border-bottom: 2px solid #ccc; transition: border-color 0.3s; position: relative; }
.input-animated:focus { border-color: #6366f1; }
.input-animated + .label {
  transition: all 0.3s ease;
  transform-origin: left;
}
.input-animated:focus + .label,
.input-animated:not(:placeholder-shown) + .label {
  transform: translateY(-24px) scale(0.8);
  color: #6366f1;
}

/* Loading skeleton */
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

/* Scroll indicator */
@keyframes scrollDown {
  0% { opacity: 0; transform: translateY(-10px); }
  50% { opacity: 1; }
  100% { opacity: 0; transform: translateY(10px); }
}
```

## Page Transitions

```css
/* View transition API */
@view-transition { navigation: auto; }

::view-transition-old(root) {
  animation: fadeOut 0.3s ease forwards;
}
::view-transition-new(root) {
  animation: fadeIn 0.3s ease forwards;
}
```

## Performance
- Sadece 	ransform ve opacity animate et
- will-change dikkatli kullan (sadece aktif animasyonlarda)
- prefers-reduced-motion media query'si ekle
- equestAnimationFrame tercih et

## Referanslar
- [MDN CSS Animations](https://developer.mozilla.org/en-US/docs/Web/CSS/animation)
- [Cubic Bezier Generator](https://cubic-bezier.com/)
- [Animation Principles](https://www.youtube.com/watch?v=yiGY0qiy8fY)
