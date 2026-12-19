---
id: brand-icon-set
title: Icon set design
category: brand-design
tags: [icons, svg, grid, sprite, currentcolor, rtl]
summary: Draw a consistent icon set on a 24 px grid with shared stroke rules, export clean SVGs and ship them as a sprite.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Icon set design

**Use when:** a product or brand needs its own icons, or you must extend an existing set (Lucide, Phosphor) without breaking its style.

## Spec (24 px grid)
- Canvas 24 x 24, live area 20 x 20 (2 px padding).
- Keylines: circle 20 diameter, square 18 x 18, portrait 16 x 20, landscape 20 x 16.
- Stroke 2 px (1.5 for a lighter set), round caps and joins, corner radius 2.
- Angles in 45 degree steps where possible; gaps between shapes at least 2 px.

## Quick start
```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor"
     stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
  <path d="M6 7h12l-1.2 11.2a2 2 0 0 1-2 1.8H9.2a2 2 0 0 1-2-1.8z"/>
  <path d="M9 7V6a3 3 0 0 1 6 0v1"/>
</svg>
```
```html
<!-- sprite usage -->
<svg class="icon"><use href="/icons.svg#bag"/></svg>
<style>.icon{width:24px;height:24px;color:var(--cm-ink)}</style>
```

## Core moves
- Draw all icons at 24 px, never scale a 48 px drawing down; make a separate 16 px set if needed with 1.5 px strokes.
- Use `stroke="currentColor"` so icons follow text color and theme.
- Build a sprite: each icon becomes `<symbol id="bag" viewBox="0 0 24 24">` in one `icons.svg`.
- RTL: mirror directional icons (back, forward, reply, send, list indentation) with `:dir(rtl) .icon-dir { transform: scaleX(-1) }`. Do not mirror logos, checkmarks, clocks, media play.
- Name icons by what they show (`bag`, `truck`), not what they do (`checkout`).
- Ship a preview HTML page with all icons at 16, 24 and 48 px on light and dark.

## Pitfalls
- Mixed stroke widths between icons. Fix: one stroke token in the template file.
- Filled and outline icons mixed in one UI. Fix: outline by default, filled only for active state.
- Half-pixel coordinates blurring at 1x. Fix: snap horizontal and vertical strokes to whole or .5 positions matching stroke width.

## Done when
- [ ] Every icon follows the grid, stroke and radius spec.
- [ ] Sprite and individual SVGs are exported and optimised.
- [ ] Directional icons mirror correctly in RTL.
