---
id: web-responsive-grid
title: Responsive grid and container queries
category: web-design
tags: [grid, responsive, container-queries, layout, breakpoints, subgrid]
summary: Lay out pages with a 12 column grid, intrinsic auto-fill grids, a bleed container and component-level container queries.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Responsive grid and container queries

**Use when:** building page layouts and components that must adapt from 320 px phones to 1920 px screens, and components that live in different widths (sidebar vs main).

## Quick start
```css
.container { width: min(100% - 48px, 1240px); margin-inline: auto; }
.grid-auto { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 280px), 1fr)); gap: clamp(16px, 2vw, 28px); }
```

## Snippet
```css
/* named-line page grid: content, wide and full bleed without wrapper divs */
.page { display: grid; grid-template-columns:
  [full-start] minmax(24px, 1fr) [wide-start] minmax(0, 120px) [content-start] min(100% - 48px, 760px) [content-end] minmax(0, 120px) [wide-end] minmax(24px, 1fr) [full-end]; }
.page > * { grid-column: content; }
.page > .wide { grid-column: wide; }
.page > .full { grid-column: full; }

/* 12 column grid for dashboards and marketing sections */
.g12 { display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); gap: 24px; }
.span-4 { grid-column: span 4; } .span-6 { grid-column: span 6; } .span-8 { grid-column: span 8; }
@media (max-width: 900px) { .g12 > * { grid-column: 1 / -1; } }

/* container queries: component adapts to its own width */
.media-card { container: card / inline-size; }
.media-card .inner { display: grid; gap: 16px; }
@container card (min-width: 460px) { .media-card .inner { grid-template-columns: 180px 1fr; align-items: center; } }
@container card (min-width: 720px) { .media-card h3 { font-size: 28px; } }

/* subgrid: align card parts across a row */
.cards { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; }
.cards > article { display: grid; grid-row: span 3; grid-template-rows: subgrid; }
```

## Breakpoints
| Name | Min width | Typical change |
| --- | --- | --- |
| sm | 600px | 2 columns of cards |
| md | 900px | sidebar appears, 12 col spans apply |
| lg | 1200px | max container 1240px reached |
| xl | 1600px | larger type via clamp, not new layout |

## Core moves
- Prefer intrinsic layouts (`auto-fill` + `minmax(min(100%, X), 1fr)`) over many media queries.
- `min(100%, 280px)` inside minmax prevents overflow on screens narrower than the minimum.
- Media queries for page layout; container queries for components reused in different slots.
- `minmax(0, 1fr)` instead of `1fr` when children contain long words or code, to avoid blowout.
- Use `gap`, never margins on grid children.
- Use `svh`/`dvh` for viewport heights on mobile.

## Pitfalls
- Horizontal scroll from a single wide child: add `min-width: 0` on grid/flex children; check with `* { outline: 1px solid red }`.
- Container query on an element that is also the one being measured: queries apply to descendants only.
- Hardcoded `width: 1200px` sections: use the container pattern.

## Done when
- [ ] No horizontal scroll from 320 px to 1920 px.
- [ ] Components look right in main column and in sidebar (container queries).
- [ ] Layout uses gap and logical properties throughout.
