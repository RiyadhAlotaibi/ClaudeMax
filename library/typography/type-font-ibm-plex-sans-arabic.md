---
id: type-font-ibm-plex-sans-arabic
title: IBM Plex Sans Arabic
category: typography
tags: [ibm-plex-sans-arabic, plex, arabic, ui, house-font, ofl]
summary: Use IBM Plex Sans Arabic, the ClaudeMax house Arabic font, for UI, body text and bilingual systems with IBM Plex or Inter.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# IBM Plex Sans Arabic

**Use when:** setting Arabic UI, websites, reports and body text in the ClaudeMax house style.

## Facts
- Designers: Mike Abbink, Bold Monday (Plex), with Khajag Apelian and Wael Morcos (Arabic).
- Seven static weights: Thin 100, ExtraLight 200, Light 300, Regular 400, Medium 500, SemiBold 600, Bold 700. No italic, not variable.
- Subsets: Arabic, Latin, Latin Extended, Cyrillic Extended. License: SIL Open Font License.

## Quick start
```html
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@400;500;700&family=Inter:wght@400..700&display=swap" rel="stylesheet">
<style>
  html[lang="ar"] body { font: 400 17px/1.8 "Inter", "IBM Plex Sans Arabic", sans-serif; }
  h1, h2 { font-weight: 700; line-height: 1.35; }
  .label { font-weight: 500; }
</style>
```

## Core moves
- Load only the weights you use: 400, 500 and 700 cover most products.
- Body 16 to 18 px, line height 1.7 to 1.9; headings 1.3 to 1.4.
- Pair with IBM Plex Sans (same skeleton) or Inter (house Latin) placed first in the stack.
- Use 300 for large elegant display in luxury themes, 600 to 700 for buttons and nav.
- Tabular numbers for tables: `font-variant-numeric: tabular-nums`.
- For video and images, render with HarfBuzz-aware tools (see type-arabic-shaping-rendering).

## Pitfalls
- Requesting all 7 weights on Google Fonts. Fix: 2 to 3 weights, each is a separate download.
- Synthetic bold because 700 was not loaded. Fix: verify in DevTools that the real face is used.
- Faux italic for Arabic quotes. Fix: use color, weight or quotation marks « ».

## Done when
- [ ] Only used weights are loaded and none are synthesized.
- [ ] Latin font is placed before it in the stack.
- [ ] Body text line height at least 1.7.
