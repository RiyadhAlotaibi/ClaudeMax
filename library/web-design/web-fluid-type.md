---
id: web-fluid-type
title: Fluid typography with clamp
category: web-design
tags: [typography, clamp, fluid-type, type-scale, serif, readability]
summary: Build a fluid type scale with clamp(), pair Instrument Serif headlines with Inter body, and tune line height, measure and wrapping.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Fluid typography with clamp

**Use when:** setting the type system for any site so headings scale smoothly between phone and desktop without breakpoint jumps.

## Quick start
```css
:root {
  --fs-xs: clamp(12px, 0.74rem + 0.1vw, 13px);
  --fs-sm: clamp(13.5px, 0.82rem + 0.15vw, 15px);
  --fs-base: clamp(15px, 0.9rem + 0.25vw, 17px);
  --fs-lg: clamp(18px, 1rem + 0.6vw, 22px);
  --fs-h3: clamp(22px, 1.1rem + 1vw, 30px);
  --fs-h2: clamp(30px, 1.3rem + 2.4vw, 52px);
  --fs-h1: clamp(42px, 1.4rem + 5vw, 96px);
  --fs-display: clamp(56px, 1rem + 9vw, 160px);
}
```

## Snippet
```css
body { font-family: var(--cm-font, "Inter", system-ui, sans-serif); font-size: var(--fs-base); line-height: 1.6;
  -webkit-font-smoothing: antialiased; text-rendering: optimizeLegibility; }
h1, h2, .display { font-family: var(--cm-font-display, "Instrument Serif", serif); font-weight: 400; letter-spacing: -.02em; text-wrap: balance; }
h1 { font-size: var(--fs-h1); line-height: 1; }
h2 { font-size: var(--fs-h2); line-height: 1.05; }
h3 { font-size: var(--fs-h3); line-height: 1.2; font-weight: 600; letter-spacing: -.01em; }
h1 em, h2 em { font-style: italic; color: var(--cm-accent); }
p { max-width: 68ch; text-wrap: pretty; }
.eyebrow { font-size: var(--fs-xs); text-transform: uppercase; letter-spacing: .14em; color: var(--cm-muted); }
:lang(ar) h1, :lang(ar) h2 { letter-spacing: 0; line-height: 1.3; font-weight: 600; }   /* Arabic needs taller lines, no tracking */
```
```html
<link rel="preload" href="/fonts/InstrumentSerif-Regular.woff2" as="font" type="font/woff2" crossorigin>
<style>
@font-face { font-family: "Instrument Serif"; src: url(/fonts/InstrumentSerif-Regular.woff2) format("woff2"); font-display: swap; }
@font-face { font-family: "Instrument Serif"; font-style: italic; src: url(/fonts/InstrumentSerif-Italic.woff2) format("woff2"); font-display: swap; }
</style>
```

## How to compute a clamp
For 42 px at 360 px viewport to 96 px at 1440 px: slope = (96 - 42) / (1440 - 360) = 0.05, so 5vw. Intercept = 42 - 0.05 * 360 = 24 px = 1.5rem. Result: `clamp(42px, 1.5rem + 5vw, 96px)`. Keep a rem part so browser zoom still scales text (WCAG 1.4.4).

## Core moves
- Ratio around 1.25 on mobile growing to 1.33+ on desktop; clamp handles that automatically.
- Body 15 to 17 px, line-height 1.6; headings line-height 0.95 to 1.15.
- Measure 60 to 75 characters (`max-width: 68ch`).
- `text-wrap: balance` for headings, `pretty` for paragraphs.
- Self-host fonts as WOFF2, preload only the hero face, `font-display: swap`.
- Arabic: IBM Plex Sans Arabic, no negative letter-spacing, line-height +0.15 vs Latin, never italic.

## Pitfalls
- Pure `vw` font sizes: text does not zoom. Always mix rem + vw.
- Italic Arabic: Arabic has no italic; style the accent word with colour instead.
- Preloading 6 font files: only preload what renders above the fold.

## Done when
- [ ] Headings scale smoothly from 320 to 1920 px with no jumps.
- [ ] 200% browser zoom keeps text readable and unclipped.
- [ ] Fonts load with no invisible text (FOIT) and minimal shift.
