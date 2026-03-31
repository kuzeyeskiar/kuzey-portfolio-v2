---
description: Accessibility & Inclusive Design - WCAG uyumlu, erişilebilir ve kapsayıcı web tasarımı
---

# Accessibility & Inclusive Design

WCAG 2.1 AA uyumlu erişilebilir web uygulamaları oluşturma workflow'u.

## Adımlar

### 1. Erişilebilirlik Audit
- Lighthouse Accessibility skoru
- axe DevTools taraması
- Keyboard-only navigation testi
- Screen reader testi (NVDA/VoiceOver)
- Renk kontrast kontrolü

### 2. Semantic HTML
```html
<!-- ✅ Doğru -->
<header>
  <nav aria-label="Ana navigasyon">
    <ul role="list">
      <li><a href="/">Ana Sayfa</a></li>
    </ul>
  </nav>
</header>
<main>
  <article>
    <h1>Sayfa Başlığı</h1>
    <section aria-labelledby="section-title">
      <h2 id="section-title">Bölüm Başlığı</h2>
    </section>
  </article>
  <aside aria-label="Yan içerik">...</aside>
</main>
<footer>...</footer>

<!-- ❌ Yanlış -->
<div class="header">
  <div class="nav">
    <div class="link" onclick="...">Ana Sayfa</div>
  </div>
</div>
```

### 3. ARIA Attributes
```html
<!-- Landmarks -->
<div role="banner">Header</div>
<div role="navigation">Nav</div>
<div role="main">Content</div>
<div role="complementary">Sidebar</div>
<div role="contentinfo">Footer</div>

<!-- Widgets -->
<button aria-expanded="false" aria-controls="menu">Menü</button>
<div id="menu" role="menu" aria-hidden="true">...</div>

<!-- Live regions -->
<div aria-live="polite" aria-atomic="true">
  <!-- Dynamic content updates -->
</div>

<!-- States -->
<button aria-pressed="true">Bold</button>
<input aria-invalid="true" aria-describedby="error-msg">
<span id="error-msg" role="alert">Email geçersiz</span>
```

### 4. Keyboard Navigation
```css
/* Focus visible styles */
:focus-visible {
  outline: 3px solid #6366f1;
  outline-offset: 2px;
  border-radius: 4px;
}

/* Skip to content link */
.skip-link {
  position: absolute;
  top: -100%;
  left: 50%;
  transform: translateX(-50%);
  z-index: 10000;
  padding: 12px 24px;
  background: #6366f1;
  color: white;
  border-radius: 0 0 8px 8px;
}
.skip-link:focus {
  top: 0;
}
```
```javascript
// Focus trap for modals
function trapFocus(element) {
  const focusableElements = element.querySelectorAll(
    'a[href], button:not([disabled]), input:not([disabled]), select, textarea, [tabindex]:not([tabindex="-1"])'
  );
  const first = focusableElements[0];
  const last = focusableElements[focusableElements.length - 1];
  
  element.addEventListener('keydown', (e) => {
    if (e.key === 'Tab') {
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
    if (e.key === 'Escape') closeModal();
  });
}
```

### 5. Color & Contrast
```javascript
// WCAG contrast ratios
// Normal text: minimum 4.5:1 (AA), 7:1 (AAA)
// Large text (18pt+): minimum 3:1 (AA), 4.5:1 (AAA)
// UI components: minimum 3:1

// Don't rely on color alone
// ✅ Icon + color + text for status
// ❌ Only color change for errors
```

### 6. Forms
```html
<form>
  <div class="field">
    <label for="email">Email <span aria-hidden="true">*</span></label>
    <input
      id="email"
      type="email"
      required
      aria-required="true"
      aria-describedby="email-hint email-error"
      autocomplete="email"
    >
    <p id="email-hint" class="hint">örnek: isim@email.com</p>
    <p id="email-error" class="error" role="alert" hidden>
      Geçerli bir email adresi giriniz.
    </p>
  </div>
  <button type="submit">Gönder</button>
</form>
```

### 7. Images & Media
```html
<!-- Decorative image -->
<img src="pattern.svg" alt="" role="presentation">

<!-- Informative image -->
<img src="chart.png" alt="2024 satış grafiği: Q1 %23, Q2 %31, Q3 %28, Q4 %18">

<!-- Complex image -->
<figure>
  <img src="infographic.png" alt="Infographic özeti" aria-describedby="infographic-desc">
  <figcaption id="infographic-desc">Detaylı açıklama...</figcaption>
</figure>

<!-- Video -->
<video controls>
  <source src="video.mp4" type="video/mp4">
  <track kind="captions" src="captions-tr.vtt" srclang="tr" label="Türkçe" default>
  <track kind="descriptions" src="descriptions-tr.vtt" srclang="tr" label="Sesli betimleme">
</video>
```

### 8. Responsive & Zoom
- 200% zoom'da içerik taşmasını engelle
- Text-only zoom desteği
- Minimum 16px font-size
- Horizontal scroll'dan kaçın

### 9. Test Araçları
- **axe DevTools** - Otomatik tarama
- **WAVE** - Web accessibility evaluation
- **Colour Contrast Analyser** - Kontrast kontrolü
- **NVDA** (Windows) / **VoiceOver** (Mac) - Screen reader
- **Lighthouse** - Accessibility skoru
- **Pa11y** - CI/CD entegrasyonu

### 10. Checklist
- [ ] Tüm images alt text'e sahip
- [ ] Heading hiyerarşisi mantıksal
- [ ] Tüm forms label'a sahip
- [ ] Keyboard ile her yere ulaşılabilir
- [ ] Focus indicator görünür
- [ ] Skip navigation link mevcut
- [ ] Color contrast AA uyumlu
- [ ] ARIA doğru kullanılmış
- [ ] Error mesajları erişilebilir
- [ ] Reduced motion desteği
