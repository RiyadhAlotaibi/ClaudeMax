---
id: web-charts-area
title: Charts area
category: web-design
tags: [charts, svg, sparkline, bar-chart, dashboard, dataviz]
summary: Draw dependency-free SVG line and bar charts themed with house tokens, with tooltips, accessible tables and Chart.js when you need more.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Charts area

**Use when:** a dashboard, report or landing page needs a revenue line, bar comparison or sparkline that matches the theme.

## Quick start
```html
<figure class="chart-card">
  <figcaption><span class="muted">Revenue, last 14 days</span><b>48,210 SAR</b></figcaption>
  <svg id="rev" viewBox="0 0 600 200" role="img" aria-labelledby="rev-title"><title id="rev-title">Revenue rising from 2,100 to 4,300 SAR per day</title></svg>
  <details><summary>Show data</summary><table id="rev-table"></table></details>
</figure>
```

## Snippet
```js
function lineChart(svg, data, { pad = 12 } = {}) {
  const W = 600, H = 200, max = Math.max(...data) * 1.1, min = Math.min(0, ...data);
  const x = i => pad + i * (W - pad * 2) / (data.length - 1);
  const y = v => H - pad - (v - min) / (max - min) * (H - pad * 2);
  const pts = data.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`);
  const ns = 'http://www.w3.org/2000/svg', el = (n, a) => Object.entries(a).reduce((e, [k, v]) => (e.setAttribute(k, v), e), document.createElementNS(ns, n));
  svg.append(
    el('path', { d: `M${pts[0]} L${pts.join(' L')} L${x(data.length - 1)},${H - pad} L${x(0)},${H - pad}Z`, class: 'area' }),
    el('polyline', { points: pts.join(' '), class: 'line' }));
  [.25, .5, .75].forEach(f => svg.prepend(el('line', { x1: 0, x2: W, y1: H * f, y2: H * f, class: 'grid' })));
}
lineChart(document.getElementById('rev'), [2100, 2400, 2250, 2800, 3100, 2900, 3300, 3500, 3400, 3900, 4100, 3950, 4200, 4300]);
```
```css
.chart-card { margin: 0; padding: 20px; border-radius: 22px; border: 1px solid var(--cm-line); background: var(--cm-bg); }
.chart-card figcaption { display: grid; gap: 2px; margin-bottom: 12px; } .chart-card b { font-size: 26px; font-variant-numeric: tabular-nums; }
.chart-card svg { width: 100%; height: auto; overflow: visible; }
.line { fill: none; stroke: var(--cm-accent); stroke-width: 2.5; stroke-linejoin: round; stroke-linecap: round; vector-effect: non-scaling-stroke; }
.area { fill: color-mix(in srgb, var(--cm-accent) 14%, transparent); }
.grid { stroke: var(--cm-line); stroke-dasharray: 3 5; }
@media (prefers-reduced-motion: no-preference) {
  .line { stroke-dasharray: 2000; stroke-dashoffset: 2000; animation: draw 1.4s var(--cm-ease) forwards; }
  @keyframes draw { to { stroke-dashoffset: 0; } } }
```
Bars in pure CSS: `<div class="bars" style="--max:120"><i style="--v:80"></i>...</div>` with `.bars i { height: calc(var(--v) / var(--max) * 100%); background: var(--cm-accent); border-radius: 8px 8px 4px 4px; }`.

## Core moves
- Pick the chart by question: trend = line, compare = bar, part of whole = stacked bar (avoid pies over 4 slices).
- Colours from tokens: series 1 `--cm-accent`, series 2 `--cm-accent-2`, everything else `--cm-muted`.
- Every chart has a text title stating the takeaway and a data table fallback.
- `vector-effect: non-scaling-stroke` keeps line width constant when the SVG scales.
- For interactivity at scale use Chart.js or ECharts; read colours via `getComputedStyle(document.documentElement).getPropertyValue('--cm-accent')` and redraw on theme change.
- Y axis starts at zero for bars; label units ("SAR", "%").

## Pitfalls
- Rainbow palettes: two accent colours plus greys read better.
- Charts that ignore dark mode: re-read CSS variables on `data-theme` change (MutationObserver on `<html>`).
- Tooltips as the only way to read values: provide the table.

## Done when
- [ ] Chart readable in `shop` and `night` themes.
- [ ] Screen readers get a meaningful title and a data table.
- [ ] Resizes from 320 px to 1400 px without blurring or clipping.
