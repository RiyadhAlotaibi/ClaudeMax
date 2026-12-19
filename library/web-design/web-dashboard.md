---
id: web-dashboard
title: Dashboard layout
category: web-design
tags: [dashboard, analytics, kpi, sidebar, layout, app-shell]
summary: Build an analytics dashboard shell with sidebar, top bar, KPI cards, chart area and recent activity using CSS grid areas.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Dashboard layout

**Use when:** users log in to see numbers at a glance: sales, traffic, orders, usage. For CRUD-heavy back offices see `web-admin-panel`.

## Quick start
```html
<div class="app">
  <aside class="side"><a class="logo" href="/">RiyadhShop</a><nav>Overview, Orders, Products, Customers</nav></aside>
  <header class="top"><h1>Overview</h1><select aria-label="Period"><option>Last 7 days</option><option>Last 30 days</option></select></header>
  <main class="main">
    <section class="kpis">
      <article class="kpi"><p>Revenue</p><strong>48,210 SAR</strong><span class="up">+12.4%</span></article>
      <article class="kpi"><p>Orders</p><strong>312</strong><span class="down">-3.1%</span></article>
    </section>
    <section class="panel chart">see web-charts-area</section>
    <section class="panel recent">latest orders table</section>
  </main>
</div>
```

## Snippet
```css
.app { display: grid; min-height: 100svh; grid-template-columns: 248px 1fr; grid-template-rows: 64px 1fr;
  grid-template-areas: "side top" "side main"; background: var(--cm-surface); }
.side { grid-area: side; background: var(--cm-bg); border-inline-end: 1px solid var(--cm-line); padding: 20px; }
.top { grid-area: top; display: flex; align-items: center; justify-content: space-between; padding-inline: 28px; }
.main { grid-area: main; padding: 8px 28px 40px; display: grid; gap: 20px;
  grid-template-columns: repeat(12, 1fr); align-content: start; }
.kpis { grid-column: 1 / -1; display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 16px; }
.kpi, .panel { background: var(--cm-bg); border: 1px solid var(--cm-line); border-radius: 20px; padding: 20px; }
.kpi strong { display: block; font-size: 28px; font-variant-numeric: tabular-nums; margin-block: 6px; }
.up { color: #2f7a52; } .down { color: #b3412f; }
.chart { grid-column: span 8; } .recent { grid-column: span 4; }
@media (max-width: 1100px) { .chart, .recent { grid-column: 1 / -1; } }
@media (max-width: 760px) { .app { grid-template-columns: 1fr; grid-template-areas: "top" "main"; } .side { display: none; } }
```

## Core moves
- 4 KPI cards max in the first row: value, label, delta vs previous period with arrow and colour.
- Use `font-variant-numeric: tabular-nums` so numbers do not jitter on update.
- One period selector controls every widget; persist it in the URL (`?range=30d`).
- Skeleton loaders shaped like the final cards (see `web-toast` for errors, not alerts).
- Empty states with a next action ("No orders yet, share your store link").
- Format with `Intl.NumberFormat` and compact notation for large values (`48.2K`).
- On mobile, sidebar becomes a drawer (see `web-drawer`).

## Pitfalls
- Colour alone for up/down: add an arrow or sign for colour blind users.
- 15 widgets on one screen: prioritise, move the rest to detail pages.
- Polling every second: refresh every 30 to 60 s or use server-sent events.

## Done when
- [ ] Every KPI shows value, period and change direction in text.
- [ ] Layout works at 360, 768, 1280 and 1920 px.
- [ ] Loading, empty and error states exist for every widget.
- [ ] Period selection survives a page reload.
