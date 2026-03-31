---
name: data-visualization
description: D3.js, Chart.js, Recharts ve interaktif veri görselleştirme dashboard'ları için kapsamlı skill seti
---

# Data Visualization Skill

Profesyonel veri görselleştirme teknikleri, kütüphane entegrasyonları ve interaktif dashboard'lar.

## Chart.js

### Kurulum & Temel Kullanım
```bash
npm install chart.js react-chartjs-2
```

```typescript
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, ArcElement, PointElement, LineElement, Filler } from 'chart.js';
import { Bar, Doughnut, Line } from 'react-chartjs-2';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, ArcElement, PointElement, LineElement, Filler);

// Bar Chart
const barData = {
  labels: ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs'],
  datasets: [{
    label: 'Gelir (₺)',
    data: [12000, 19000, 15000, 22000, 28000],
    backgroundColor: 'rgba(99, 102, 241, 0.7)',
    borderColor: 'rgb(99, 102, 241)',
    borderWidth: 1,
    borderRadius: 8,
  }],
};

const barOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: { position: 'top' as const },
    title: { display: true, text: 'Aylık Gelir', font: { size: 18 } },
    tooltip: {
      callbacks: {
        label: (ctx: any) => `₺${ctx.parsed.y.toLocaleString('tr-TR')}`,
      },
    },
  },
  scales: {
    y: {
      beginAtZero: true,
      ticks: { callback: (v: number) => `₺${v.toLocaleString('tr-TR')}` },
    },
  },
};

<Bar data={barData} options={barOptions} height={300} />
```

## Recharts (React-native)

```typescript
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const data = [
  { name: 'Ocak', value: 4000, growth: 2400 },
  { name: 'Şubat', value: 3000, growth: 1398 },
  { name: 'Mart', value: 2000, growth: 9800 },
];

const COLORS = ['#6366f1', '#8b5cf6', '#a78bfa', '#c4b5fd'];

function Dashboard() {
  return (
    <ResponsiveContainer width="100%" height={400}>
      <AreaChart data={data}>
        <defs>
          <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#6366f1" stopOpacity={0.8}/>
            <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
        <XAxis dataKey="name" />
        <YAxis />
        <Tooltip formatter={(value: number) => `₺${value.toLocaleString()}`} />
        <Area type="monotone" dataKey="value" stroke="#6366f1" fillOpacity={1} fill="url(#colorValue)" />
      </AreaChart>
    </ResponsiveContainer>
  );
}
```

## D3.js Temelleri

```typescript
import * as d3 from 'd3';

function createBarChart(container: HTMLElement, data: { label: string; value: number }[]) {
  const margin = { top: 20, right: 20, bottom: 40, left: 60 };
  const width = 600 - margin.left - margin.right;
  const height = 400 - margin.top - margin.bottom;

  const svg = d3.select(container)
    .append('svg')
    .attr('viewBox', `0 0 ${width + margin.left + margin.right} ${height + margin.top + margin.bottom}`)
    .append('g')
    .attr('transform', `translate(${margin.left},${margin.top})`);

  const x = d3.scaleBand().domain(data.map(d => d.label)).range([0, width]).padding(0.3);
  const y = d3.scaleLinear().domain([0, d3.max(data, d => d.value)!]).nice().range([height, 0]);

  // Bars with animation
  svg.selectAll('.bar')
    .data(data)
    .join('rect')
    .attr('class', 'bar')
    .attr('x', d => x(d.label)!)
    .attr('width', x.bandwidth())
    .attr('y', height)
    .attr('height', 0)
    .attr('fill', '#6366f1')
    .attr('rx', 4)
    .transition()
    .duration(800)
    .delay((_, i) => i * 100)
    .attr('y', d => y(d.value))
    .attr('height', d => height - y(d.value));

  // Axes
  svg.append('g').attr('transform', `translate(0,${height})`).call(d3.axisBottom(x));
  svg.append('g').call(d3.axisLeft(y).ticks(5));
}
```

## Dashboard KPI Kartları

```css
.kpi-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 1.5rem;
}

.kpi-card {
  background: linear-gradient(135deg, rgba(99, 102, 241, 0.1), rgba(139, 92, 246, 0.05));
  border: 1px solid rgba(99, 102, 241, 0.2);
  border-radius: 16px;
  padding: 1.5rem;
  transition: transform 0.2s, box-shadow 0.2s;
}

.kpi-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 32px rgba(99, 102, 241, 0.15);
}

.kpi-value {
  font-size: 2rem;
  font-weight: 700;
  background: linear-gradient(135deg, #6366f1, #8b5cf6);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.kpi-change.positive { color: #10b981; }
.kpi-change.negative { color: #ef4444; }
```

## Veri Formatlama Utilities

```typescript
export const formatters = {
  currency: (val: number, locale = 'tr-TR', currency = 'TRY') =>
    new Intl.NumberFormat(locale, { style: 'currency', currency }).format(val),
  
  percentage: (val: number) => `%${(val * 100).toFixed(1)}`,
  
  compact: (val: number) => {
    if (val >= 1e9) return `${(val / 1e9).toFixed(1)}B`;
    if (val >= 1e6) return `${(val / 1e6).toFixed(1)}M`;
    if (val >= 1e3) return `${(val / 1e3).toFixed(1)}K`;
    return val.toString();
  },
  
  date: (date: Date, locale = 'tr-TR') =>
    new Intl.DateTimeFormat(locale, { day: 'numeric', month: 'long', year: 'numeric' }).format(date),
};
```

## Referanslar
- [D3.js Documentation](https://d3js.org/)
- [Chart.js](https://www.chartjs.org/)
- [Recharts](https://recharts.org/)
- [Observable D3 Examples](https://observablehq.com/@d3)
