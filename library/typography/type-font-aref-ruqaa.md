---
id: type-font-aref-ruqaa
title: Aref Ruqaa
category: typography
tags: [aref-ruqaa, ruqaa, arabic, display, free-font, ofl, color-font]
summary: Use Aref Ruqaa, the free Ruqaa-style Arabic font, for warm handwritten headlines, logos and greetings, plus its Ink color version.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Aref Ruqaa

**Use when:** you want a handwritten, traditional Ruqaa feel (خط الرقعة) for headlines, greetings, cafe and food brands, certificates or video titles.

## Facts
- Designers: Abdullah Aref (Ruqaa), Khaled Hosny; Latin glyphs credited to Hermann Zapf's design.
- Weights: Regular 400 and Bold 700. No italic, not variable.
- Scripts: Arabic, Latin, Latin Extended. License: SIL Open Font License (free for commercial use).
- Aref Ruqaa Ink: a color font version (COLRv1 plus OpenType-SVG tables), same weights.

## Quick start
```html
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Aref+Ruqaa:wght@400;700&display=swap" rel="stylesheet">
<h1 style="font:700 72px/1.5 'Aref Ruqaa', serif">رمضان كريم</h1>
```

## Core moves
- Best from 28 px up; at body sizes the compact Ruqaa forms are tiring to read.
- Line height 1.4 to 1.7; Ruqaa has short ascenders compared to Naskh, so it can sit tighter than Amiri.
- Pair with IBM Plex Sans Arabic or Tajawal for body text; for Latin headlines pair with a classical serif.
- Bold for signage and thumbnails, Regular for elegant cards and certificates.
- Ink version for festive titles: Chromium and Firefox use its COLRv1 table, Safari its SVG table; still list Aref Ruqaa as the fallback.
- For logos, use it as a starting sketch, then customise key letters (see brand-arabic-calligraphic-logo).

## Pitfalls
- Using it for paragraphs or UI labels. Fix: headlines and short phrases only.
- Faux bold or italic from CSS. Fix: load the 700 weight; never `font-style: italic` on Arabic.
- Expecting harakat stacking like a Quran font. Fix: for fully vocalised text use Amiri or Amiri Quran.

## Done when
- [ ] Used only for short display text at 28 px+.
- [ ] Both weights loaded if both are used, no synthesized styles.
- [ ] Ink version has a plain fallback.
