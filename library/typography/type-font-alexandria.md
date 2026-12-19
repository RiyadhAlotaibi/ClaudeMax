---
id: type-font-alexandria
title: Alexandria
category: typography
tags: [alexandria, geometric, arabic, variable, montserrat, headline, ofl]
summary: Use Alexandria, a geometric Arabic and Latin variable family from 100 to 900, for bold modern brands, posters and product UI.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Alexandria

**Use when:** you need a confident geometric look in both Arabic and Latin from one family: startups, fitness, real estate, modern retail, campaign headlines.

## Facts
- Designers: Mohamed Gaber (Arabic) and Julieta Ulanovsky (Latin, designer of Montserrat).
- Variable `wght` 100 to 900. Subsets: Arabic, Latin, Latin Extended, Vietnamese.
- License: SIL Open Font License.

## Quick start
```html
<link href="https://fonts.googleapis.com/css2?family=Alexandria:wght@100..900&display=swap" rel="stylesheet">
<style>
  .hero h1 { font: 800 clamp(44px, 7vw, 104px)/1.2 "Alexandria", sans-serif; letter-spacing: 0; }
  .hero p  { font: 300 19px/1.8 "Alexandria", sans-serif; }
  .stat    { font-weight: 900; font-variant-numeric: tabular-nums; }
</style>
```

## Core moves
- One family for both scripts: headings 700 to 900, body 300 to 400.
- Geometric round forms suit circular logos, badges and icon-heavy layouts.
- Pairs naturally with Montserrat if you need extra Latin styles (italics, more widths).
- Body text 16 to 18 px, line height 1.75; the wide letters need room.
- Animate weight on scroll or hover for lively headlines (100 to 900 is a dramatic range).

## Pitfalls
- Using 100 or 200 for text below 24 px. Fix: thin weights only for very large display.
- Letter-spacing on Arabic headings to match spaced Latin caps. Fix: keep Arabic letter-spacing 0 (see type-arabic-type-scale).
- Loading the whole range when you need two weights. Fix: request `wght@400;800`.

## Done when
- [ ] Weight range loaded matches actual use.
- [ ] Arabic and Latin headings balanced visually.
- [ ] Thin weights only at display sizes.
