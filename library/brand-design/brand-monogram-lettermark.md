---
id: brand-monogram-lettermark
title: Monogram and lettermark logos
category: brand-design
tags: [monogram, lettermark, initials, svg, logo]
summary: Build two-letter monograms like RA by sharing strokes, balancing optical weight and keeping the mark legible at icon size.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Monogram and lettermark logos

**Use when:** the brand is known by initials (RA, RS) or the full name is too long for an icon, avatar or stamp.

## Quick start
Start from two letters on a 100 x 100 grid and look for a shared stroke. In "RA" the right leg of R can become the left diagonal of A.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="none"
     stroke="currentColor" stroke-width="9" stroke-linejoin="round" stroke-linecap="round">
  <!-- R: stem, bowl, leg that doubles as A's left stroke -->
  <path d="M18 84V18h22a16 16 0 0 1 0 32H18"/>
  <path d="M38 50L54 84"/>
  <!-- A: shares the diagonal direction, apex at top right -->
  <path d="M54 84L70 18L86 84"/>
  <path d="M61 62h18"/>
</svg>
```

## Core moves
- Choose one construction: shared stroke, overlap with knockout, enclosed in a shape (circle, square, octagon) or stacked.
- Equal optical weight: the letter with more ink (R) gets a slightly thinner stroke or narrower bowl.
- Keep counters (holes) at least 15 percent of the mark height or they fill in at 32 px.
- Use stroke-based drafting, then outline strokes for the final file so it scales predictably.
- Bilingual monogram: pair a Latin initial with an Arabic letter (ر with A) only if both remain readable to each audience.
- Enclosures add stability for app icons: circle for friendly, rounded square (22 percent radius) for tech.
- Test the mark at 24 px in a browser tab and at 110 px in an Instagram circle crop.

## Pitfalls
- Letters merged so far nobody reads the initials. Fix: ask three people what letters they see.
- Interlocking that only works in one weight. Fix: test the mark in black and in reversed white.
- Overlap areas with tiny slivers. Fix: make gaps at least equal to the stroke width.
- Stroke-based SVG shipped as final. Fix: convert strokes to paths in Inkscape (Path, Stroke to Path).

## Done when
- [ ] Both letters are read correctly by people who did not see the sketches.
- [ ] Mark works inside a circle crop and a rounded square.
- [ ] Final SVG has outlined paths only, no strokes or fonts.
- [ ] 16, 32 and 180 px exports look clean.
