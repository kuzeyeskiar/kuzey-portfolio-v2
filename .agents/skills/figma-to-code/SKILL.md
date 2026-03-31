---
name: figma-to-code
description: Figma tasarımını pixel-perfect koda çevirme workflow'u için kapsamlı skill seti
---

# Figma-to-Code Skill

Figma tasarımlarını pixel-perfect, production-ready koda dönüştürme teknikleri.

## Figma API Entegrasyonu

```typescript
const FIGMA_TOKEN = process.env.FIGMA_ACCESS_TOKEN;
const BASE_URL = 'https://api.figma.com/v1';

async function getFigmaFile(fileKey: string) {
  const response = await fetch(`${BASE_URL}/files/${fileKey}`, {
    headers: { 'X-Figma-Token': FIGMA_TOKEN! },
  });
  return response.json();
}

async function getNodeImages(fileKey: string, nodeIds: string[], format = 'png', scale = 2) {
  const ids = nodeIds.join(',');
  const response = await fetch(
    `${BASE_URL}/images/${fileKey}?ids=${ids}&format=${format}&scale=${scale}`,
    { headers: { 'X-Figma-Token': FIGMA_TOKEN! } }
  );
  return response.json();
}
```

## Figma → CSS Dönüşüm Kuralları

### Auto Layout → Flexbox/Grid
```
Figma Auto Layout     →  CSS
─────────────────────────────────
Horizontal            →  display: flex; flex-direction: row;
Vertical              →  display: flex; flex-direction: column;
Gap: 16               →  gap: 16px;
Padding: 24           →  padding: 24px;
Fill container        →  flex: 1;
Hug contents          →  width: fit-content;
Fixed width           →  width: 300px;
Space between         →  justify-content: space-between;
Wrap                  →  flex-wrap: wrap;
```

### Figma Özellikleri → CSS
```
Corner Radius: 12     →  border-radius: 12px;
Opacity: 80%          →  opacity: 0.8;
Blur: 20              →  backdrop-filter: blur(20px);
Drop Shadow           →  box-shadow: x y blur spread color;
Inner Shadow          →  box-shadow: inset x y blur spread color;
Stroke: 1px inside    →  border: 1px solid color;
Stroke: outside       →  outline: 1px solid color;
Fill: Linear gradient →  background: linear-gradient(deg, color1, color2);
```

### Typography Mapping
```
Figma                  →  CSS
─────────────────────────────────
Font Family: Inter     →  font-family: 'Inter', sans-serif;
Font Size: 16          →  font-size: 16px; (veya 1rem)
Font Weight: Semi Bold →  font-weight: 600;
Line Height: 150%      →  line-height: 1.5;
Letter Spacing: -2%    →  letter-spacing: -0.02em;
Text Align: Center     →  text-align: center;
Text Transform: Upper  →  text-transform: uppercase;
```

## Responsive Strateji

```css
/* Figma frame boyutlarına göre breakpoint'ler */
/* Mobile: 375px frame */
/* Tablet: 768px frame */
/* Desktop: 1440px frame */

/* Container max-width: Figma'daki ana frame genişliği */
.container {
  max-width: 1200px; /* Figma'daki content area */
  margin: 0 auto;
  padding: 0 24px; /* Figma'daki side padding */
}

/* Grid: Figma'daki column sayısına göre */
.grid {
  display: grid;
  grid-template-columns: repeat(12, 1fr); /* 12-column grid */
  gap: 24px; /* Figma'daki gutter */
}
```

## Pixel-Perfect Checklist
- [ ] Font ailesi ve ağırlıkları doğru mu?
- [ ] Spacing değerleri tam olarak uyuyor mu?
- [ ] Renk kodları hex/rgba olarak doğru mu?
- [ ] Border radius değerleri uyumlu mu?
- [ ] Shadow değerleri export edildi mi?
- [ ] Hover/active state'ler uygulandı mı?
- [ ] Responsive davranış tasarıma uygun mu?
- [ ] Görsel assetler @2x çözünürlükte mi?
- [ ] Icon'lar SVG olarak export edildi mi?
- [ ] Line-height ve letter-spacing doğru mu?

## Referanslar
- [Figma REST API](https://www.figma.com/developers/api)
- [Figma Dev Mode](https://www.figma.com/dev-mode/)
