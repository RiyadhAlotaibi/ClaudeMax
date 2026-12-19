---
id: brand-infographics
title: Infographics
category: brand-design
tags: [infographic, data, charts, icons, svg, social]
summary: Turn data or a process into an accurate, scannable infographic with one message, sourced numbers and brand styling.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Infographics

**Use when:** explaining statistics, a process, a comparison or a timeline visually, for social media, reports or the web.

## Quick start
1. Write the one-sentence message first ("70 بالمئة من الطلبات تجي من الجوال").
2. Pick the form: big number, bar comparison, steps, timeline, map, or part-to-whole.
3. Sketch the reading path (top to bottom, right to left for Arabic) and limit to 5 to 7 blocks.
4. Build in SVG or HTML so text stays sharp and editable.

```svg
<svg viewBox="0 0 600 120" font-family="IBM Plex Sans Arabic" direction="rtl">
  <rect x="0" y="20" width="420" height="36" rx="8" fill="#0F7B5F"/>
  <rect x="420" y="20" width="180" height="36" rx="8" fill="#A8E6CF"/>
  <text x="590" y="90" text-anchor="start" font-size="22" fill="#1C1A17">الجوال 70٪</text>
</svg>
```

## Core moves
- Bars start at zero; never use 3D or pie charts with more than 4 slices.
- Big numbers in a heavy weight with tabular figures; label units right next to them.
- One icon style (same stroke, size, corner radius, see brand-icon-set).
- Color encodes meaning: accent for the highlight, neutrals for context; check color-blind safety (do not rely on red vs green alone).
- Cite the source and date at the bottom in 12 to 14 px at 1080 width.
- Sizes: 1080 x 1350 for Instagram, 1200 x long for blogs, A4 for reports.

## Pitfalls
- Decorative icons that hide the data. Fix: data first, icons support labels.
- Area-scaled circles drawn by radius. Fix: scale area, `r = sqrt(value)`.
- Mixing Arabic-Indic and Latin digits in one graphic. Fix: choose one numeral system (see type-numerals).

## Done when
- [ ] The main message is readable in 5 seconds.
- [ ] Every number is correct, sourced and dated.
- [ ] Text is live or outlined vector, never blurry raster.
