---
id: brand-tech-look
title: Tech brand look (night theme)
category: brand-design
tags: [tech, night, dark, lime, teal, glow, developer]
summary: Build the Riyadh night tech look, lime #C8F58A and teal #22C9A0 on #0F1311, with grids, mono type and soft glows.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Tech brand look (night theme)

**Use when:** designing for developer tools, AI products, SaaS, the ClaudeMax brand itself, or anything that should feel technical and modern.

## Quick start: tokens
```css
[data-theme="night"] {
  --cm-bg:#0F1311; --cm-surface:#161B18; --cm-line:#243029;
  --cm-ink:#E8F0EA; --cm-muted:#8A9A90;
  --cm-accent:#C8F58A; --cm-accent-2:#22C9A0;
  --cm-grad:linear-gradient(in oklch 135deg,#C8F58A,#22C9A0);
  --cm-shadow:0 0 0 1px #243029, 0 20px 60px -20px rgba(34,201,160,.25);
}
.grid-bg { background-image:
  linear-gradient(#ffffff08 1px, transparent 1px), linear-gradient(90deg, #ffffff08 1px, transparent 1px);
  background-size: 48px 48px; }
.glow { box-shadow: 0 0 40px rgba(200,245,138,.25); }
.btn-primary { background: var(--cm-accent); color: #0F1311; border-radius: 999px; }
```

## Core moves
- Contrast is strong by default: lime on bg 15.05:1, teal on bg 8.85:1, muted #8A9A90 6.34:1.
- Lime for primary actions and key numbers, teal for secondary highlights and links; never lime text on teal (1.7:1).
- Type: Inter for UI, a mono (JetBrains Mono or IBM Plex Mono) for code, stats and labels; Arabic in IBM Plex Sans Arabic.
- Visual language: faint 48 px grid, 1 px borders #243029, terminal snippets, small status dots, gradient strokes on icons.
- Glow sparingly: one glowing element per view, radial gradients instead of large blur filters.
- Motion: quick and precise, 200 to 400 ms, `cubic-bezier(.2,.7,.2,1)`; typing or count-up effects for numbers.
- Imagery: product screenshots in device frames, abstract gradient meshes, no stock photos of people pointing at screens.

## Pitfalls
- Pure #000 backgrounds with neon text causing eye strain. Fix: #0F1311 base and #E8F0EA body text.
- Everything glowing. Fix: one hero glow, everything else flat.
- Neon colors in print. Fix: lime is out of CMYK gamut; plan a print variant (see brand-print-bleed-cmyk).

## Done when
- [ ] Night tokens applied and contrast verified.
- [ ] Lime limited to primary actions and highlights.
- [ ] Grid, mono labels and restrained glow form a consistent system.
