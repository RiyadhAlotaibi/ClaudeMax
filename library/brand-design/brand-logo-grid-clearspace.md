---
id: brand-logo-grid-clearspace
title: Logo grid, clear space and minimum size
category: brand-design
tags: [logo, grid, clear-space, minimum-size, construction]
summary: Construct a logo on a grid, then define clear space, minimum sizes and misuse rules that keep it consistent everywhere.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Logo grid, clear space and minimum size

**Use when:** a logo is approved and you must document how it is built and how much room it needs, or when refining curves on a construction grid.

## Quick start
- Build the mark on a square unit grid (8 x 8 or 12 x 12 units) with circles from a ratio set such as 1, 1.618, 2.618.
- Define the unit `x` = height of a recognisable part (the mark's bowl, or the cap height of the wordmark).
- Clear space = `1x` on all sides. Minimum size = digital 24 px tall (mark) / 80 px wide (wordmark), print 15 mm wide.

```css
/* Enforce clear space in UI */
.logo { --x: 0.5em; padding: var(--x); height: 2em; min-width: 80px; }
```

## Core moves
- Snap anchor points to grid intersections and tangents; curves meet at 0, 90, 180, 270 degrees when possible.
- Use the same corner radius family everywhere (for example 2, 4, 8 units).
- Draw the construction sheet as a separate SVG layer with thin cyan guides (`stroke="#22C9A0" stroke-width=".25"`) for the brand guide.
- Show clear space with a dashed box and `x` labels, once per lockup (horizontal, stacked, mark).
- Minimum sizes per version: mark only can go smaller than the full lockup; record both.
- Misuse page: never stretch, rotate, recolor outside palette, add shadows, outline, or place on busy photos without a scrim.
- Placement rules: top-right for Arabic-first layouts, top-left for Latin-first.

## Pitfalls
- Grids that are pure decoration and do not match the drawing. Fix: overlay the grid on the real final paths.
- Clear space defined in pixels. Fix: define in `x` so it scales.
- Minimum size tested only on retina screens. Fix: test on a 1x display and in print.

## Done when
- [ ] Construction sheet exists for the mark and wordmark.
- [ ] Clear space is defined in units of `x` with a diagram.
- [ ] Minimum digital and print sizes are stated per version.
- [ ] A misuse page with at least 6 examples exists.
