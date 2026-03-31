---
name: landing-page
description: Yüksek dönüşümlü, premium landing page tasarlama ve geliştirme skill seti
---

# Landing Page Skill

Conversion-optimized, premium kalitede landing page oluşturma teknikleri ve pattern'leri.

## Hero Section Patterns

### Gradient Hero
```css
.hero {
  min-height: 100vh;
  display: flex;
  align-items: center;
  background: linear-gradient(135deg, #0f0c29 0%, #302b63 50%, #24243e 100%);
  position: relative;
  overflow: hidden;
}

.hero::before {
  content: '';
  position: absolute;
  inset: 0;
  background: radial-gradient(circle at 30% 50%, rgba(99, 102, 241, 0.15) 0%, transparent 50%),
              radial-gradient(circle at 70% 80%, rgba(139, 92, 246, 0.1) 0%, transparent 50%);
}

.hero-content { position: relative; z-index: 1; max-width: 700px; }
.hero-title {
  font-size: clamp(2.5rem, 5vw, 4.5rem);
  font-weight: 800;
  line-height: 1.1;
  background: linear-gradient(135deg, #fff 0%, #c4b5fd 100%);
  -webkit-background-clip: text; -webkit-text-fill-color: transparent;
}
.hero-subtitle { font-size: 1.25rem; color: rgba(255,255,255,0.7); margin-top: 1.5rem; line-height: 1.7; }
```

### CTA Button Styles
```css
.cta-primary {
  display: inline-flex; align-items: center; gap: 0.5rem;
  padding: 1rem 2.5rem;
  font-size: 1.1rem; font-weight: 700;
  color: white;
  background: linear-gradient(135deg, #6366f1, #8b5cf6);
  border: none; border-radius: 12px;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 4px 15px rgba(99, 102, 241, 0.4);
}
.cta-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 25px rgba(99, 102, 241, 0.5);
}
.cta-primary:active { transform: translateY(0); }
```

## Social Proof Section
```html
<section class="social-proof">
  <div class="logo-bar">
    <p>Güvenilen markalar</p>
    <div class="logo-scroll">
      <!-- Infinite scroll animation -->
      <img src="logo1.svg" alt="Marka 1" />
      <img src="logo2.svg" alt="Marka 2" />
    </div>
  </div>
  
  <div class="testimonials">
    <div class="testimonial-card">
      <div class="stars">★★★★★</div>
      <blockquote>"Bu ürün işimizi %300 büyüttü."</blockquote>
      <div class="author">
        <img src="avatar.jpg" alt="" />
        <div><strong>Ahmet Yılmaz</strong><span>CEO, TechCorp</span></div>
      </div>
    </div>
  </div>
</section>
```

## Pricing Section
```css
.pricing-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 2rem; align-items: start; }
.pricing-card { padding: 2.5rem; border-radius: 20px; border: 1px solid #e2e8f0; background: white; }
.pricing-card.popular {
  border-color: #6366f1; position: relative;
  box-shadow: 0 0 40px rgba(99, 102, 241, 0.15);
  transform: scale(1.05);
}
.pricing-card.popular::before {
  content: 'En Popüler';
  position: absolute; top: -12px; left: 50%; transform: translateX(-50%);
  padding: 4px 16px; background: #6366f1; color: white; border-radius: 20px; font-size: 0.75rem;
}
.pricing-amount { font-size: 3rem; font-weight: 800; }
.pricing-amount span { font-size: 1rem; color: #64748b; }
```

## FAQ Accordion
```javascript
document.querySelectorAll('.faq-question').forEach(button => {
  button.addEventListener('click', () => {
    const answer = button.nextElementSibling;
    const isOpen = button.getAttribute('aria-expanded') === 'true';
    
    // Close all
    document.querySelectorAll('.faq-question').forEach(b => {
      b.setAttribute('aria-expanded', 'false');
      b.nextElementSibling.style.maxHeight = '0';
    });
    
    // Toggle current
    if (!isOpen) {
      button.setAttribute('aria-expanded', 'true');
      answer.style.maxHeight = answer.scrollHeight + 'px';
    }
  });
});
```

## Conversion Optimization
- Above the fold: Clear value proposition + CTA
- Single primary CTA per section
- Trust signals: logos, testimonials, stats
- Reduce form fields (her alan %5 dönüşüm kaybı)
- Sticky CTA on mobile
- Social proof near CTAs
- Urgency/scarcity (dürüst şekilde)

## Referanslar
- [Landing Page Best Practices](https://unbounce.com/landing-page-articles/)
- [Conversion Rate Optimization](https://www.optimizely.com/)
