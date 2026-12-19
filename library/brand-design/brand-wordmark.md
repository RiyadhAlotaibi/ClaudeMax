---
id: brand-wordmark
title: Wordmarks
category: brand-design
tags: [wordmark, logotype, kerning, lockup, bilingual]
summary: Turn a brand name into a distinctive wordmark with custom kerning, one signature detail and matched Arabic and Latin lockups.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Wordmarks

**Use when:** the name itself is the logo (RiyadhShop, ClaudeMax) and you need it to look owned, not just typed.

## Quick start
1. Set the name in 4 candidate fonts (Instrument Serif, Inter Bold, a geometric sans, a display serif). Check each font license allows logo use.
2. Pick one and convert to outlines.
3. Kern pair by pair at large size, then add exactly one signature detail.

```css
/* House-style wordmark draft before outlining */
.wordmark { font: 400 96px/1 "Instrument Serif", serif; letter-spacing: -0.02em; }
.wordmark em { font-style: italic; color: var(--cm-accent); }  /* Riyadh<em>Shop</em> */
```

## Core moves
- One signature detail only: a cut terminal, a joined ligature, an italic accent word, a custom dot.
- Kern optically: round letters (o, e) sit closer, straight pairs (l, i) need more space. Squint test at 25 percent zoom.
- Lowercase feels friendly, all caps feels formal; caps need +4 to +10 percent tracking.
- Camel-case names (RiyadhShop) can split by weight or style instead of color, so the mono version still works.
- Bilingual lockup: match visual weight and optical height; Arabic usually sits 10 to 20 percent larger to look equal.
- Build horizontal and stacked lockups; stacked is for square spaces like profile pictures.
- Keep the wordmark readable at 80 px wide for mobile headers.

## Pitfalls
- Shipping a live font in the SVG. Fix: outline text (Inkscape: Path, Object to Path) so it renders everywhere.
- Too-tight tracking that blurs at small sizes. Fix: make a small-size version with +2 percent tracking.
- Mixing three fonts in one wordmark. Fix: one family, use weight or italic for contrast.
- Logo built on a font with a "personal use only" license. Fix: use OFL fonts or buy a license (see type-font-licensing).

## Done when
- [ ] Kerning is checked at large size and at 80 px wide.
- [ ] Text is outlined in all final files.
- [ ] Horizontal, stacked, Arabic, Latin and bilingual versions exist.
- [ ] Font license for logo use is recorded in the brand guide.
