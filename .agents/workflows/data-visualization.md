---
description: Data Visualization - D3.js, Chart.js ve interaktif veri görselleştirme dashboard'ları
---

# Data Visualization & Dashboards

Profesyonel veri görselleştirme ve interaktif dashboard oluşturma workflow'u.

## Adımlar

### 1. Veri Analizi
- Veri kaynağını belirle (API, CSV, JSON, database)
- Veri yapısını anla (zaman serisi, kategorik, coğrafi, network)
- Hangi insight'lar verilmeli? (trend, karşılaştırma, dağılım, korelasyon)
- Hedef kitle: Teknik/non-teknik kullanıcılar

### 2. Grafik Türü Seçimi
| Veri Türü | Önerilen Grafik |
|-----------|----------------|
| Zaman trendi | Line chart, Area chart |
| Karşılaştırma | Bar chart (vertical/horizontal) |
| Dağılım | Histogram, Box plot |
| Oranlar | Pie chart, Donut chart |
| İlişki | Scatter plot, Bubble chart |
| Hiyerarşi | Treemap, Sunburst |
| Coğrafi | Choropleth map, Bubble map |
| Akış | Sankey diagram, Funnel |
| KPI | Gauge, Stat card |

### 3. Chart.js (Hızlı & Kolay)
// turbo
```bash
npm install chart.js react-chartjs-2
```
```typescript
import { Line, Bar, Doughnut } from 'react-chartjs-2';
import { Chart, registerables } from 'chart.js';
Chart.register(...registerables);

const data = {
  labels: ['Oca', 'Şub', 'Mar', 'Nis', 'May', 'Haz'],
  datasets: [{
    label: 'Gelir',
    data: [3000, 4500, 3200, 5100, 4800, 6200],
    borderColor: '#6366f1',
    backgroundColor: 'rgba(99, 102, 241, 0.1)',
    fill: true,
    tension: 0.4,
    pointRadius: 4,
    pointHoverRadius: 8,
  }],
};

const options = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: { position: 'top', labels: { usePointStyle: true } },
    tooltip: { mode: 'index', intersect: false },
  },
  scales: {
    y: { beginAtZero: true, grid: { color: 'rgba(255,255,255,0.05)' } },
    x: { grid: { display: false } },
  },
  interaction: { mode: 'nearest', axis: 'x', intersect: false },
};
```

### 4. D3.js (İleri Seviye)
```javascript
import * as d3 from 'd3';

// SVG setup
const svg = d3.select('#chart')
  .append('svg')
  .attr('viewBox', `0 0 ${width} ${height}`)
  .append('g')
  .attr('transform', `translate(${margin.left},${margin.top})`);

// Scales
const xScale = d3.scaleTime()
  .domain(d3.extent(data, d => d.date))
  .range([0, innerWidth]);

const yScale = d3.scaleLinear()
  .domain([0, d3.max(data, d => d.value)])
  .range([innerHeight, 0]);

// Line generator
const line = d3.line()
  .x(d => xScale(d.date))
  .y(d => yScale(d.value))
  .curve(d3.curveCatmullRom);

// Draw with animation
svg.append('path')
  .datum(data)
  .attr('d', line)
  .attr('fill', 'none')
  .attr('stroke', '#6366f1')
  .attr('stroke-width', 2)
  .attr('stroke-dasharray', function() { return this.getTotalLength(); })
  .attr('stroke-dashoffset', function() { return this.getTotalLength(); })
  .transition()
  .duration(2000)
  .attr('stroke-dashoffset', 0);
```

### 5. Dashboard Layout
```css
.dashboard {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  grid-template-rows: auto;
  gap: 24px;
  padding: 24px;
}

.stat-card { grid-column: span 1; }
.chart-large { grid-column: span 2; grid-row: span 2; }
.chart-medium { grid-column: span 2; }
.chart-small { grid-column: span 1; }
.table-full { grid-column: span 4; }

@media (max-width: 1024px) {
  .dashboard { grid-template-columns: repeat(2, 1fr); }
  .chart-large, .table-full { grid-column: span 2; }
}
```

### 6. KPI Stat Cards
```html
<div class="stat-card">
  <div class="stat-icon">📈</div>
  <div class="stat-content">
    <span class="stat-label">Toplam Gelir</span>
    <span class="stat-value">₺234,567</span>
    <span class="stat-change positive">+12.5% geçen aya göre</span>
  </div>
</div>
```

### 7. Real-time Updates
```javascript
// WebSocket ile real-time data
const ws = new WebSocket('wss://api.example.com/stream');
ws.onmessage = (event) => {
  const data = JSON.parse(event.data);
  chart.data.datasets[0].data.push(data.value);
  chart.data.labels.push(data.timestamp);
  if (chart.data.labels.length > 50) {
    chart.data.datasets[0].data.shift();
    chart.data.labels.shift();
  }
  chart.update('none'); // No animation for real-time
};

// Polling alternative
setInterval(async () => {
  const data = await fetchLatestData();
  updateChart(data);
}, 5000);
```

### 8. Export & Download
```javascript
// SVG export
function downloadSVG(svgElement, filename) {
  const svgData = new XMLSerializer().serializeToString(svgElement);
  const blob = new Blob([svgData], { type: 'image/svg+xml' });
  saveAs(blob, `${filename}.svg`);
}

// PNG export
function downloadPNG(canvas, filename) {
  canvas.toBlob(blob => saveAs(blob, `${filename}.png`));
}

// CSV export
function downloadCSV(data, filename) {
  const csv = Papa.unparse(data);
  const blob = new Blob([csv], { type: 'text/csv' });
  saveAs(blob, `${filename}.csv`);
}
```

### 9. Interaction Patterns
- Tooltip on hover
- Click to filter/drill-down
- Brush selection (date range)
- Zoom & pan
- Cross-chart filtering
- Legend toggle
