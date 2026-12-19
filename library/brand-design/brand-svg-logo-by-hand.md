---
id: brand-svg-logo-by-hand
title: Logo as SVG by hand
category: brand-design
tags: [svg, path, viewbox, svgo, vector]
summary: Write clean, tiny logo SVGs by hand with viewBox, primitives and path commands, then optimise and verify them.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Logo as SVG by hand

**Use when:** you need a crisp, editable logo or mark without a design app, or you want to clean an exported SVG down to a few hundred bytes.

## Quick start
```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" role="img" aria-label="ClaudeMax">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#C8F58A"/><stop offset="1" stop-color="#22C9A0"/>
    </linearGradient>
  </defs>
  <rect width="64" height="64" rx="14" fill="#0F1311"/>
  <path d="M40 22a14 14 0 1 0 0 20" fill="none" stroke="url(#g)" stroke-width="6" stroke-linecap="round"/>
  <circle cx="44" cy="32" r="4" fill="#C8F58A"/>
</svg>
```

## Core moves
- Always set `viewBox`, never fixed `width`/`height` on the master; let CSS size it.
- Work on integer coordinates on a 24, 48 or 64 unit grid so edges land on pixels.
- Path commands: `M` move, `L` line, `H`/`V` straight, `C` cubic curve, `A` arc, `Z` close. Lowercase = relative.
- Arc recipe for a circle segment: `A r r 0 large-arc sweep x y`.
- Use `fill="currentColor"` for mono marks so the logo follows text color in UI.
- Add `role="img"` and `aria-label` for accessibility on inline SVG.
- Optimise: `npx svgo logo.svg -o logo.min.svg --multipass` (ask first: downloads svgo).
- Convert text and strokes to paths before handoff: `inkscape logo.svg --export-text-to-path --export-plain-svg -o logo-out.svg`.

## Pitfalls
- Gradient `id` collisions when two inline SVGs share `id="g"`. Fix: prefix ids per file (`cm-logo-g`).
- Decimals with 6 digits from exports. Fix: svgo `floatPrecision: 2`.
- Hidden layers and editor metadata bloating the file. Fix: plain SVG export plus svgo.
- Stroke-only logos that change weight when scaled with `vector-effect`. Fix: outline the final.

## Done when
- [ ] File opens identically in Chrome, Safari and Inkscape.
- [ ] Master SVG is under 2 KB for a simple mark.
- [ ] Mono version uses `currentColor`.
- [ ] No `<text>`, no embedded rasters, unique ids.
