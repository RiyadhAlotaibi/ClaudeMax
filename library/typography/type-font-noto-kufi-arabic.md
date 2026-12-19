---
id: type-font-noto-kufi-arabic
title: Noto Kufi Arabic
category: typography
tags: [noto-kufi-arabic, noto, kufi, arabic, ui, variable, ofl]
summary: Use Noto Kufi Arabic, a 100 to 900 variable Kufi from Google's Noto family, for UI, dashboards and sturdy bilingual systems.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Noto Kufi Arabic

**Use when:** you need a dependable, wide-weight Kufi-style sans for apps, dashboards, signage or government-style interfaces, matching Noto Sans.

## Facts
- Publisher: Google (Noto project). Variable `wght` 100 to 900.
- Subsets: Arabic, Latin, Latin Extended, math, symbols.
- Part of Noto, so it pairs with Noto Sans, Noto Naskh Arabic and Noto Sans Arabic for full coverage.
- License: SIL Open Font License.

## Quick start
```css
@import url("https://fonts.googleapis.com/css2?family=Noto+Kufi+Arabic:wght@100..900&family=Noto+Sans:wght@100..900&display=swap");
:root { font-family: "Noto Sans", "Noto Kufi Arabic", sans-serif; }
.kpi { font-weight: 800; font-variant-numeric: tabular-nums; }
```

## Core moves
- Wide weight range lets one file serve thin display and heavy numbers; use 300 to 400 for body, 600 to 800 for headings.
- Kufi forms are more horizontal than Naskh; body text reads well at 16 to 18 px with line height 1.7.
- For long-form reading, switch paragraphs to Noto Naskh Arabic and keep Noto Kufi for UI.
- Noto Sans Arabic (also variable, with a `wdth` axis 62.5 to 100) is the alternative when you need condensed widths.
- Self-host and subset for production (see type-font-loading-performance); the full variable file is large.

## Pitfalls
- Loading 100..900 when you only use 400 and 700. Fix: request just those weights or subset the variable file.
- Mixing Noto Kufi and a different Latin family with unequal weights. Fix: stay within Noto for systems.
- Ultra-thin 100 weight for Arabic body. Fix: 300 minimum for text, 100 to 200 only for very large display.

## Done when
- [ ] Weights in use are the only ones loaded.
- [ ] Body text 16 px+ with line height about 1.7.
- [ ] Noto Sans used for Latin in the same system.
