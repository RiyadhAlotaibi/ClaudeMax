---
id: motion-svg-path-draw
title: SVG path drawing
category: animation
tags: [svg, stroke, line-drawing, signature, logo]
summary: Draw SVG strokes on screen with stroke-dasharray and pathLength for logos, signatures, charts and Arabic calligraphy outlines.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# SVG path drawing

**Use when:** a logo, signature, icon, route line or calligraphy outline should appear as if drawn
by a pen.

## Quick start
```html
<svg viewBox="0 0 200 80" class="draw">
  <defs><linearGradient id="gold"><stop offset="0" stop-color="#8C6A2B"/><stop offset=".5" stop-color="#F3D27A"/><stop offset="1" stop-color="#B8892F"/></linearGradient></defs>
  <path pathLength="1" d="M10 60 C 40 10, 80 10, 100 40 S 160 70, 190 20" />
</svg>
```
```css
.draw path {
  fill: none; stroke: url(#gold) currentColor; stroke-width: 3; stroke-linecap: round;
  stroke-dasharray: 1; stroke-dashoffset: 1;
  animation: draw 1.8s cubic-bezier(.65,0,.35,1) forwards;
}
@keyframes draw { to { stroke-dashoffset: 0; } }
```

## Core moves
- `pathLength="1"` normalizes every path so `dasharray: 1` and `dashoffset: 1` work without measuring.
- Without `pathLength`, measure: `const len = path.getTotalLength(); path.style.strokeDasharray = len; path.style.strokeDashoffset = len;`.
- Multi-path logos: stagger with `animation-delay: calc(var(--i) * 150ms)` per path.
- Draw then fill: animate stroke first, then fade `fill-opacity` from 0 to 1 starting 70 percent through.
- Scroll-linked drawing: `animation-timeline: view()` with `animation-range: entry 20% cover 60%`.
- GSAP DrawSVGPlugin (free since 3.13): `gsap.from("path", { drawSVG: 0, duration: 1.5, stagger: 0.1 })`.
- Gold stroke: the `#gold` gradient above, with `currentColor` as the fallback paint.

## Pitfalls
- Paths made of filled shapes (most exported logos and Arabic calligraphy) have no visible stroke to draw. Ask for a centerline stroke version or trace one in Illustrator.
- `vector-effect: non-scaling-stroke` changes dash math. Avoid it on drawn paths.
- Compound paths draw all sub-paths at once. Split them into separate `<path>` elements for sequential drawing.
- Very long, complex paths draw at uneven speed. Split into segments with their own durations.

## Done when
- [ ] Path draws from start to end in the intended direction (reverse the path in the editor if not).
- [ ] Final state is a solid, fully drawn stroke or fill.
- [ ] Reduced motion shows the final drawing instantly.
- [ ] Stroke width scales correctly at mobile sizes.
