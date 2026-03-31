---
description: Portfolio & Showcase - Profesyonel geliştirici/tasarımcı portfolio sitesi oluşturma
---

# Portfolio & Showcase Sitesi

İlgi çekici, premium kalitede profesyonel portfolio sitesi oluşturma workflow'u.

## Adımlar

### 1. İçerik Stratejisi
- Kim için: Müşteriler, işverenler, ajanslar
- Hangi çalışmalar sergilenecek
- Kişisel marka mesajı
- İletişim stratejisi

### 2. Sayfa Yapısı
1. **Hero**: Ad, unvan, kısa pitch, CTA
2. **About**: Bio, fotoğraf, deneyim, skill'ler
3. **Work/Projects**: 6-12 proje showcase
4. **Services**: Sunulan hizmetler (opsiyonel)
5. **Testimonials**: Müşteri referansları
6. **Blog**: Teknik yazılar (opsiyonel)
7. **Contact**: İletişim formu + bilgiler

### 3. Hero Section Patterns
```html
<!-- Pattern 1: Minimal Text -->
<section class="hero">
  <h1 class="hero-title">
    <span class="line">Merhaba, ben</span>
    <span class="line gradient-text">Kuzey.</span>
  </h1>
  <p class="hero-subtitle">Senior Full-Stack Developer & UI/UX Designer</p>
  <div class="hero-cta">
    <a href="#work" class="btn-primary">Çalışmalarım</a>
    <a href="#contact" class="btn-secondary">İletişim</a>
  </div>
</section>

<!-- Pattern 2: Split Layout -->
<section class="hero hero-split">
  <div class="hero-content">...</div>
  <div class="hero-visual">
    <!-- 3D model, abstract art, veya portre -->
  </div>
</section>

<!-- Pattern 3: Interactive / 3D Background -->
<section class="hero">
  <canvas id="hero-canvas"></canvas>
  <div class="hero-content-overlay">...</div>
</section>
```

### 4. Project Showcase
```typescript
interface Project {
  title: string;
  slug: string;
  category: 'web' | 'mobile' | 'branding' | '3d';
  description: string;
  thumbnail: string;
  images: string[];
  technologies: string[];
  liveUrl?: string;
  githubUrl?: string;
  year: number;
  featured: boolean;
}

// Filterable grid
function ProjectGrid({ projects }) {
  const [filter, setFilter] = useState('all');
  const filtered = filter === 'all' 
    ? projects 
    : projects.filter(p => p.category === filter);
  
  return (
    <>
      <FilterTabs active={filter} onChange={setFilter} />
      <div className="project-grid">
        {filtered.map(project => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </>
  );
}
```

### 5. Project Card Animasyonları
```css
.project-card {
  position: relative;
  overflow: hidden;
  border-radius: 16px;
  cursor: pointer;
  aspect-ratio: 16/10;
}

.project-card img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 600ms ease;
}

.project-card:hover img {
  transform: scale(1.08);
}

.project-card .overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(transparent 40%, rgba(0,0,0,0.85));
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  padding: 24px;
  opacity: 0;
  transition: opacity 400ms ease;
}

.project-card:hover .overlay {
  opacity: 1;
}

.project-card .overlay h3 {
  transform: translateY(20px);
  transition: transform 400ms ease 100ms;
}

.project-card:hover .overlay h3 {
  transform: translateY(0);
}
```

### 6. Skill Visualization
```html
<!-- Skill bars -->
<div class="skill">
  <div class="skill-header">
    <span>React/Next.js</span>
    <span>95%</span>
  </div>
  <div class="skill-bar">
    <div class="skill-progress" style="--width: 95%"></div>
  </div>
</div>

<!-- Veya: Orbital/circular skill display -->
<!-- Veya: Tag cloud -->
<!-- Veya: Interactive radar chart -->
```

### 7. Smooth Page Transitions
- GSAP page transitions
- View Transitions API
- Scroll-triggered reveals
- Cursor custom effects (opsiyonel)
- Magnetic buttons

### 8. Dark Premium Aesthetic
```css
:root {
  --bg: #0a0a0f;
  --surface: #12121a;
  --surface-hover: #1a1a28;
  --text: #e4e4e7;
  --text-muted: #71717a;
  --accent: #6366f1;
  --accent-glow: rgba(99, 102, 241, 0.3);
  --gradient: linear-gradient(135deg, #6366f1, #8b5cf6, #a855f7);
}
```

### 9. Performance & SEO
- Static generation (SSG)
- Image optimization
- Lazy loading
- Schema.org Person markup
- OpenGraph images
- Sitemap
- Lighthouse 95+ all categories
