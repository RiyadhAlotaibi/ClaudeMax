---
id: brand-poster-design
title: Poster design
category: brand-design
tags: [poster, print, hierarchy, a-series, event]
summary: Design posters that read from across a room, with a three-level hierarchy, correct paper sizes and print-ready export.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Poster design

**Use when:** making event, campaign, product or exhibition posters for print or large screens.

## Sizes
| Size | mm | Pixels at 300 dpi (with 3 mm bleed) |
| --- | --- | --- |
| A3 | 297 x 420 | 3579 x 5031 |
| A2 | 420 x 594 | 5031 x 7087 |
| A1 | 594 x 841 | 7087 x 10004 |
| 50 x 70 cm | 500 x 700 | 5976 x 8339 |
Large formats viewed from far away can use 150 dpi.

## Quick start
- Write the poster in 3 levels: what (headline, 3 to 6 words), when and where (2 lines), details (small block + QR).
- Rule of thumb: about 25 mm of letter height for every 3 m of viewing distance for the headline.
- Squint test: at 10 percent zoom only the headline and the main image should be visible.

```css
@page { size: 297mm 420mm; margin: 0; }
.poster { width:297mm; height:420mm; padding:18mm; display:grid; grid-template-rows:auto 1fr auto; }
.poster h1 { font: 400 46mm/0.95 "Instrument Serif", serif; }
.poster h1 em { font-style: italic; color: var(--cm-accent); }
```

## Core moves
- One dominant visual (photo, shape or type) taking 40 to 60 percent of the area.
- Big serif headline with one italic accent word (house style), or a bold Arabic display face (Lalezar, Reem Kufi Bold).
- Strong grid: 6 or 12 columns, margins at least 15 mm on A3.
- Limit to 2 typefaces and 1 accent color plus neutrals.
- QR at least 25 mm on A3, with a short URL printed under it.
- Export PDF/X-4 with bleed; for screens export 2160 x 3840 PNG.

## Pitfalls
- Everything bold, so nothing is. Fix: one headline, everything else regular weight.
- Small details in corners where frames and tape cover them. Fix: keep 15 mm safe margin.
- Low-resolution web images enlarged. Fix: check effective dpi (pixels / inches) at 150 or above.

## Done when
- [ ] Headline readable at the planned distance.
- [ ] Hierarchy passes the squint test.
- [ ] Bleed, safe margin and image resolution verified in the PDF.
