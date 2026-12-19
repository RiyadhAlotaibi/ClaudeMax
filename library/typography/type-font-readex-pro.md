---
id: type-font-readex-pro
title: Readex Pro
category: typography
tags: [readex-pro, lexend, readability, arabic, variable, hexp, ofl]
summary: Use Readex Pro, the Arabic and Latin extension of Lexend built for reading ease, with its weight and hyper-expansion axes.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Readex Pro

**Use when:** readability is the priority: education, accessibility-focused products, kids reading, long UI sessions, dyslexia-friendly design.

## Facts
- Designers: Thomas Jockin, Nadine Chahine, Bonnie Shaver-Troup, Santiago Orozco, Hector Gomez. Extends Lexend to Arabic.
- Variable axes: `wght` 160 to 700, and `HEXP` (hyper-expansion) 0 to 100 that widens letter spacing and shapes for easier reading.
- Subsets: Arabic, Latin, Latin Extended, Vietnamese. License: SIL Open Font License.

## Quick start
```html
<link href="https://fonts.googleapis.com/css2?family=Readex+Pro:wght@160..700&display=swap" rel="stylesheet">
<style>
  body { font: 400 17px/1.8 "Readex Pro", sans-serif; }
  .easy-read { font-variation-settings: "HEXP" 60; }   /* needs a file that includes the HEXP axis */
</style>
```

## Core moves
- Default text weight 350 to 400; the axis allows fine steps (for example 380 on dark mode to offset glow).
- HEXP is a custom (uppercase) axis, so set it with `font-variation-settings`; self-host the full variable file from the Readex repository if your CSS API request does not include it.
- One family for Arabic and Latin keeps bilingual pages consistent.
- Offer a "comfortable reading" toggle that raises HEXP and line height for users who want it.
- Pairs with Lexend directly for Latin-only parts of a product.

## Pitfalls
- Assuming the Google CSS request includes HEXP when you asked only for `wght`. Fix: check the served file's axes (`fonttools ttx -t fvar`).
- Very low weights (160 to 250) for body text. Fix: 350 minimum for reading.
- Applying high HEXP to tight UI components. Fix: use it in reading areas, test layout overflow.

## Done when
- [ ] Weights and axes in use are present in the loaded file.
- [ ] Reading text at 17 px+ with line height about 1.8.
- [ ] Optional easy-read mode tested.
