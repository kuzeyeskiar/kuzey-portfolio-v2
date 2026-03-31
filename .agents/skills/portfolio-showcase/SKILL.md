---
name: portfolio-showcase
description: Profesyonel geliÅŸtirici/tasarÄ±mcÄ± portfolio sitesi oluÅŸturma
---

# Portfolio & Showcase Skill

## Portfolio YapÄ±sÄ±
- Hero: Ä°sim, unvan, kÄ±sa tanÄ±tÄ±m, CTA
- About: DetaylÄ± biyografi, yetenekler
- Projects: Filtrelenebilir proje grid'i
- Experience: Timeline formatÄ±nda iÅŸ deneyimi
- Testimonials: Referans yorumlarÄ±
- Contact: Ä°letiÅŸim formu

## Proje KartÄ± Pattern
```css
.project-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(350px, 1fr)); gap: 2rem; }
.project-card {
  border-radius: 16px; overflow: hidden; background: #fff;
  border: 1px solid #e2e8f0; transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
}
.project-card:hover { transform: translateY(-8px); box-shadow: 0 20px 60px rgba(0,0,0,0.12); }
.project-card img { width: 100%; aspect-ratio: 16/10; object-fit: cover; transition: transform 0.6s; }
.project-card:hover img { transform: scale(1.05); }
.project-info { padding: 1.5rem; }
.project-tags { display: flex; gap: 0.5rem; flex-wrap: wrap; }
.project-tag {
  padding: 4px 12px; border-radius: 20px; font-size: 0.75rem; font-weight: 500;
  background: rgba(99, 102, 241, 0.1); color: #6366f1;
}
```

## Filtreleme Sistemi
```javascript
function filterProjects(category) {
  const cards = document.querySelectorAll('.project-card');
  cards.forEach(card => {
    const tags = card.dataset.tags?.split(',') || [];
    const show = category === 'all' || tags.includes(category);
    card.style.display = show ? '' : 'none';
    card.style.animation = show ? 'fadeInUp 0.4s ease forwards' : '';
  });
}
```

## Skills Visualization
```css
.skill-bar { height: 8px; border-radius: 4px; background: #e2e8f0; overflow: hidden; }
.skill-fill {
  height: 100%; border-radius: 4px;
  background: linear-gradient(90deg, #6366f1, #8b5cf6);
  transition: width 1.5s cubic-bezier(0.4, 0, 0.2, 1);
}
```

## Experience Timeline
```css
.timeline { position: relative; padding-left: 2rem; }
.timeline::before {
  content: ''; position: absolute; left: 0; top: 0; bottom: 0;
  width: 2px; background: linear-gradient(to bottom, #6366f1, #8b5cf6, transparent);
}
.timeline-item { position: relative; padding-bottom: 2rem; padding-left: 2rem; }
.timeline-item::before {
  content: ''; position: absolute; left: -2rem; top: 4px;
  width: 12px; height: 12px; border-radius: 50%;
  background: #6366f1; border: 3px solid #fff; box-shadow: 0 0 0 2px #6366f1;
}
```

## Referanslar
- [Awwwards Portfolio Examples](https://www.awwwards.com/websites/portfolio/)
- [Dribbble Portfolio Designs](https://dribbble.com/search/portfolio)
