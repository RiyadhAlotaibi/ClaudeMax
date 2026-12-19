---
id: type-font-reem-kufi
title: Reem Kufi
category: typography
tags: [reem-kufi, kufi, arabic, geometric, display, variable, ofl]
summary: Use Reem Kufi, a geometric Fatimid-inspired Kufi with Fun and Ink variants, for modern headings, logos and display text.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Reem Kufi

**Use when:** you want a clean geometric Kufi look for headings, logos, posters, tech and fashion brands.

## Facts
- Designers: Khaled Hosny (Arabic), Santiago Orozco (Latin, based on his Josefin Sans).
- Variable weight axis `wght` 400 to 700 (Regular to Bold). Latin, Latin Extended, Vietnamese.
- Family members: Reem Kufi Fun (playful layered color glyphs, COLR v0, same axis) and Reem Kufi Ink (COLRv1 plus OpenType-SVG, 400).
- License: SIL Open Font License.

## Quick start
```html
<link href="https://fonts.googleapis.com/css2?family=Reem+Kufi:wght@400..700&display=swap" rel="stylesheet">
<style>
  h1 { font-family: "Reem Kufi", sans-serif; font-weight: 650; font-size: clamp(40px, 6vw, 88px); line-height: 1.3; }
</style>
```

## Core moves
- Display sizes 24 px and up; for body text pair with IBM Plex Sans Arabic or Noto Kufi Arabic.
- Use intermediate weights (550, 650) from the variable axis to match Latin headline weight precisely.
- Geometric forms suit square and circular logo lockups; letters align well on grids.
- Pair with Josefin Sans for Latin harmony, or Inter for a more neutral bilingual system.
- Reem Kufi Fun for children, food and playful campaigns; Reem Kufi Ink for festive color titles with a plain fallback.
- Line height 1.3 to 1.5 for headings.

## Pitfalls
- Long paragraphs in Reem Kufi. Fix: headings only, under about 12 words.
- Static weights requested (`wght@400;700`) when you need in-between values. Fix: request the range `400..700`.
- Color font shown as blank in old browsers. Fix: always list Reem Kufi after Reem Kufi Ink in the stack.

## Done when
- [ ] Used for display text with a reading font for body.
- [ ] Variable range loaded when custom weights are used.
- [ ] Latin pairing checked side by side.
