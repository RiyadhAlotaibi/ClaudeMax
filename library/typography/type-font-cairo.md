---
id: type-font-cairo
title: Cairo
category: typography
tags: [cairo, arabic, variable, slant, titillium, ui, ofl]
summary: Use Cairo, a contemporary Arabic sans with variable weight 200 to 1000 and a slant axis, built to match Titillium Web.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Cairo

**Use when:** you need a contemporary Arabic sans with a big weight range for headlines, dashboards, sports, tech and news layouts.

## Facts
- Designer: Mohamed Gaber; Latin from Titillium Web (Accademia di Belle Arti di Urbino).
- Variable axes: `wght` 200 to 1000 and `slnt` -11 to 11.
- Subsets: Arabic, Latin, Latin Extended. License: SIL Open Font License.
- Sibling: Cairo Play, the same design with layered color glyphs (COLR v0) for playful display use.

## Quick start
```html
<link href="https://fonts.googleapis.com/css2?family=Cairo:slnt,wght@-11..11,200..1000&display=swap" rel="stylesheet">
<style>
  h1 { font-family: "Cairo", sans-serif; font-weight: 900; line-height: 1.25; }
  .live { font-variation-settings: "slnt" -8; }   /* dynamic slanted label */
  body { font: 400 17px/1.8 "Cairo", sans-serif; }
</style>
```

## Core moves
- Weight 1000 (Black) is unusual and strong; great for sports scores and big sale numbers.
- Slant axis gives a dynamic sporty feel; keep slant between -6 and -11 and only on short labels.
- Its Latin matches Titillium Web, so it is a complete bilingual family by itself.
- Request only the axes you need: `Cairo:wght@400..800` is smaller than both axes.
- Line height 1.7 to 1.9 for paragraphs; Cairo has tall ascenders.
- Animate weight on hover with `transition: font-weight .3s` for responsive feel.

## Pitfalls
- Slanted Arabic body text, which hurts reading. Fix: slant only display labels.
- Loading the full two-axis range on a mobile landing page. Fix: subset axes and weights.
- Using Cairo Play's color glyphs where print needs CMYK. Fix: use plain Cairo for print.

## Done when
- [ ] Axis ranges loaded match what is used.
- [ ] Slant limited to short display labels.
- [ ] Heavy weights reserved for emphasis and numbers.
