---
name: accessibility-design
description: WCAG uyumlu, erişilebilir ve kapsayıcı web tasarımı için kapsamlı skill seti
---

# Accessibility & Inclusive Design Skill

Bu skill, WCAG 2.2 standartlarına uygun, erişilebilir ve kapsayıcı web uygulamaları geliştirmek için gerekli tüm bilgi ve araçları içerir.

## Temel İlkeler

### WCAG 2.2 Dört Ana İlke (POUR)
1. **Perceivable** (Algılanabilir) — İçerik tüm duyularla algılanabilmeli
2. **Operable** (Kullanılabilir) — Arayüz tüm giriş yöntemleriyle çalışmalı
3. **Understandable** (Anlaşılır) — İçerik ve işlem anlaşılır olmalı
4. **Robust** (Sağlam) — Yardımcı teknolojilerle uyumlu olmalı

### Uyumluluk Seviyeleri
- **A** — Minimum erişilebilirlik (zorunlu)
- **AA** — Kabul edilen standart (hedef)
- **AAA** — En yüksek seviye (ideal)

## Renk & Kontrast

### Kontrast Oranları
```
AA Normal Text:    4.5:1 minimum
AA Large Text:     3:1 minimum (18px+ bold veya 24px+ normal)
AA UI Components:  3:1 minimum
AAA Normal Text:   7:1 minimum
AAA Large Text:    4.5:1 minimum
```

### Renk Kontrol Araçları
```javascript
// Kontrast oranı hesaplama
function getContrastRatio(color1, color2) {
  const lum1 = getRelativeLuminance(color1);
  const lum2 = getRelativeLuminance(color2);
  const lighter = Math.max(lum1, lum2);
  const darker = Math.min(lum1, lum2);
  return (lighter + 0.05) / (darker + 0.05);
}

function getRelativeLuminance({ r, g, b }) {
  const [rs, gs, bs] = [r, g, b].map(c => {
    c = c / 255;
    return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * rs + 0.7152 * gs + 0.0722 * bs;
}
```

### Renk Bağımsızlığı
```css
/* KÖTÜ: Sadece renkle bilgi verme */
.error { color: red; }

/* İYİ: Renk + ikon + metin */
.error {
  color: #d32f2f;
  border-left: 4px solid #d32f2f;
}
.error::before {
  content: "⚠ ";
  font-weight: bold;
}
```

## Semantik HTML

### Doğru Landmark Kullanımı
```html
<header role="banner">
  <nav role="navigation" aria-label="Ana menü">...</nav>
</header>

<main role="main" id="main-content">
  <article>
    <h1>Sayfa Başlığı</h1>
    <section aria-labelledby="section-title">
      <h2 id="section-title">Bölüm Başlığı</h2>
    </section>
  </article>
  <aside role="complementary" aria-label="İlgili bilgiler">...</aside>
</main>

<footer role="contentinfo">...</footer>
```

### Başlık Hiyerarşisi
```html
<!-- DOĞRU: Sıralı hiyerarşi -->
<h1>Ana Başlık</h1>
  <h2>Alt Bölüm</h2>
    <h3>Detay</h3>
  <h2>Diğer Bölüm</h2>

<!-- YANLIŞ: Atlanan seviye -->
<h1>Ana Başlık</h1>
  <h3>Bu yanlış, h2 atlandı</h3>
```

## ARIA Patterns

### Interaktif Widget'lar

#### Accordion
```html
<div class="accordion">
  <h3>
    <button
      aria-expanded="false"
      aria-controls="panel-1"
      id="accordion-header-1"
    >
      Bölüm Başlığı
      <span aria-hidden="true">▶</span>
    </button>
  </h3>
  <div
    id="panel-1"
    role="region"
    aria-labelledby="accordion-header-1"
    hidden
  >
    <p>İçerik burada</p>
  </div>
</div>
```

#### Modal Dialog
```html
<div
  role="dialog"
  aria-modal="true"
  aria-labelledby="dialog-title"
  aria-describedby="dialog-desc"
>
  <h2 id="dialog-title">Dialog Başlığı</h2>
  <p id="dialog-desc">Dialog açıklaması</p>
  <button autofocus>Tamam</button>
  <button>İptal</button>
</div>
```

```javascript
// Focus trap for modal
function trapFocus(element) {
  const focusable = element.querySelectorAll(
    'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
  );
  const first = focusable[0];
  const last = focusable[focusable.length - 1];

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

#### Tab Panel
```html
<div role="tablist" aria-label="Sekmeler">
  <button role="tab" aria-selected="true" aria-controls="tab-panel-1" id="tab-1">
    Sekme 1
  </button>
  <button role="tab" aria-selected="false" aria-controls="tab-panel-2" id="tab-2" tabindex="-1">
    Sekme 2
  </button>
</div>

<div role="tabpanel" id="tab-panel-1" aria-labelledby="tab-1">
  İçerik 1
</div>
<div role="tabpanel" id="tab-panel-2" aria-labelledby="tab-2" hidden>
  İçerik 2
</div>
```

### Live Regions
```html
<!-- Durumlar ve bildiriler -->
<div aria-live="polite" aria-atomic="true">
  Form başarıyla gönderildi.
</div>

<!-- Kritik uyarılar -->
<div role="alert" aria-live="assertive">
  Oturum süresi dolmak üzere!
</div>

<!-- Dinamik sayaçlar -->
<div aria-live="polite">
  <span>Sepetinizde <span id="cart-count">3</span> ürün var</span>
</div>
```

## Klavye Navigasyonu

### Temel Klavye Deseni
```css
/* Focus göstergesi */
:focus-visible {
  outline: 3px solid #4A90D9;
  outline-offset: 2px;
  border-radius: 2px;
}

/* Focus göstergesini sadece klavye kullanıcılarına göster */
:focus:not(:focus-visible) {
  outline: none;
}

/* Skip link */
.skip-link {
  position: absolute;
  top: -100%;
  left: 0;
  z-index: 10000;
  padding: 12px 24px;
  background: #1a1a2e;
  color: #fff;
  font-size: 16px;
}
.skip-link:focus {
  top: 0;
}
```

```html
<a href="#main-content" class="skip-link">Ana içeriğe geç</a>
```

### Custom Component Keyboard Support
```javascript
// Arrow key navigation for custom lists/menus
function handleKeyDown(event, items, currentIndex) {
  let newIndex = currentIndex;
  
  switch (event.key) {
    case 'ArrowDown':
    case 'ArrowRight':
      event.preventDefault();
      newIndex = (currentIndex + 1) % items.length;
      break;
    case 'ArrowUp':
    case 'ArrowLeft':
      event.preventDefault();
      newIndex = (currentIndex - 1 + items.length) % items.length;
      break;
    case 'Home':
      event.preventDefault();
      newIndex = 0;
      break;
    case 'End':
      event.preventDefault();
      newIndex = items.length - 1;
      break;
    case 'Enter':
    case ' ':
      event.preventDefault();
      activateItem(items[currentIndex]);
      return;
  }
  
  items[currentIndex].setAttribute('tabindex', '-1');
  items[newIndex].setAttribute('tabindex', '0');
  items[newIndex].focus();
}
```

## Form Erişilebilirliği

```html
<!-- Erişilebilir form yapısı -->
<form aria-labelledby="form-title" novalidate>
  <h2 id="form-title">İletişim Formu</h2>
  
  <div class="form-group">
    <label for="name">
      Ad Soyad <span aria-hidden="true">*</span>
      <span class="sr-only">(zorunlu)</span>
    </label>
    <input
      type="text"
      id="name"
      name="name"
      required
      aria-required="true"
      aria-describedby="name-hint name-error"
      autocomplete="name"
    />
    <span id="name-hint" class="hint">Tam adınızı giriniz</span>
    <span id="name-error" class="error" role="alert" hidden>
      Ad Soyad alanı zorunludur
    </span>
  </div>

  <fieldset>
    <legend>İletişim Tercihi <span aria-hidden="true">*</span></legend>
    <label>
      <input type="radio" name="contact" value="email" required />
      E-posta
    </label>
    <label>
      <input type="radio" name="contact" value="phone" />
      Telefon
    </label>
  </fieldset>

  <button type="submit">Gönder</button>
</form>
```

### Screen Reader Only Sınıfı
```css
.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}
```

## Medya Erişilebilirliği

### Görseller
```html
<!-- Bilgi veren görsel -->
<img src="chart.png" alt="2024 satış grafiği: Q1 %23, Q2 %31, Q3 %28, Q4 %18" />

<!-- Dekoratif görsel -->
<img src="decorative.png" alt="" role="presentation" />

<!-- Karmaşık görsel -->
<figure>
  <img src="infographic.png" alt="Şirket büyüme infografiği" aria-describedby="infographic-desc" />
  <figcaption id="infographic-desc">
    Detaylı açıklama: 2020'den 2024'e kadar...
  </figcaption>
</figure>
```

### Video & Audio
```html
<video controls>
  <source src="video.mp4" type="video/mp4" />
  <track kind="captions" src="captions-tr.vtt" srclang="tr" label="Türkçe" default />
  <track kind="descriptions" src="descriptions-tr.vtt" srclang="tr" label="Sesli Betimleme" />
</video>
```

## Motion & Animation Erişilebilirliği

```css
/* Hareket hassasiyeti */
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}

/* Karanlık mod tercihi */
@media (prefers-color-scheme: dark) {
  :root {
    --bg-color: #1a1a2e;
    --text-color: #e0e0e0;
  }
}

/* Yüksek kontrast */
@media (prefers-contrast: high) {
  :root {
    --border-color: #000;
    --text-color: #000;
    --bg-color: #fff;
  }
}
```

## Test Araçları & Checklist

### Otomatik Test
```bash
# axe-core ile test
npm install -D @axe-core/cli
npx axe http://localhost:3000

# Pa11y ile test
npm install -D pa11y
npx pa11y http://localhost:3000

# Lighthouse accessibility audit
npx lighthouse http://localhost:3000 --only-categories=accessibility --output=json
```

### Manuel Test Checklist
- [ ] Tüm sayfalar sadece klavye ile gezinilebilir mi?
- [ ] Focus sırası mantıklı mı?
- [ ] Focus göstergesi her zaman görünür mü?
- [ ] Skip link çalışıyor mu?
- [ ] Tüm görsellerin uygun alt metni var mı?
- [ ] Form hataları ekran okuyucuya bildiriliyor mu?
- [ ] Modal açıldığında focus trap çalışıyor mu?
- [ ] Renk kontrast oranları AA standardını karşılıyor mu?
- [ ] Sayfa %200 zoom'da düzgün görünüyor mu?
- [ ] `prefers-reduced-motion` desteği var mı?
- [ ] Ekran okuyucu ile tüm içerik erişilebilir mi?
- [ ] Başlık hiyerarşisi doğru mu?
- [ ] Landmark'lar doğru kullanılmış mı?
- [ ] ARIA attribute'ları doğru uygulanmış mı?

## Referanslar
- [WCAG 2.2 Quickref](https://www.w3.org/WAI/WCAG22/quickref/)
- [ARIA Authoring Practices](https://www.w3.org/WAI/ARIA/apg/)
- [a11y Project Checklist](https://www.a11yproject.com/checklist/)
- [Inclusive Components](https://inclusive-components.design/)
