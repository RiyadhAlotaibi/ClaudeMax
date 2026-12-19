---
id: type-font-almarai
title: Almarai
category: typography
tags: [almarai, boutros, arabic, sans, screen, ofl]
summary: Use Almarai by Boutros Fonts, a clean screen-first Arabic sans with four weights, for apps, news and corporate sites.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Almarai

**Use when:** you need a calm, highly legible Arabic sans designed for screens: apps, news sites, corporate pages and dashboards.

## Facts
- Designers: Boutros Fonts (Mourad Boutros).
- Weights: Light 300, Regular 400, Bold 700, ExtraBold 800. Static, no italic.
- Subsets: Arabic and Latin. License: SIL Open Font License.

## Quick start
```css
@import url("https://fonts.googleapis.com/css2?family=Almarai:wght@300;400;700;800&display=swap");
:root { --font-ar: "Almarai", sans-serif; }
body { font: 400 16px/1.8 "Inter", var(--font-ar); }
.hero h1 { font: 800 56px/1.3 var(--font-ar); }
.caption { font-weight: 300; font-size: 14px; }
```

## Core moves
- Open counters and simple joins make it strong at small sizes (14 to 16 px) on phones.
- Four weights only: map design tokens to 300, 400, 700, 800; there is no 500 or 600.
- Works well with Inter for Latin; its own Latin is fine for numbers and short words.
- Pick Almarai over Tajawal when you want a more neutral, less rounded voice.
- Headings 1.3 line height, body 1.7 to 1.8.

## Pitfalls
- `font-weight: 500` or `600` silently falling back to 400 or 700. Fix: use the real weights only.
- Light 300 for long text on low-quality screens. Fix: 400 for body.
- Mixing with another Arabic sans in the same view. Fix: one Arabic sans per product.

## Done when
- [ ] Token weights match 300, 400, 700, 800.
- [ ] Small-size text checked on a real phone.
- [ ] Latin pairing placed first in the stack.
