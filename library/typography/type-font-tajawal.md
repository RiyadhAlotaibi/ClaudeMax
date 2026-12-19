---
id: type-font-tajawal
title: Tajawal
category: typography
tags: [tajawal, boutros, arabic, sans, ui, ofl]
summary: Use Tajawal by Boutros Fonts, a friendly low-contrast Arabic sans with seven weights, for app UI, e-commerce and social graphics.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Tajawal

**Use when:** you want a modern, friendly, very legible Arabic sans for apps, online stores, social posts and Gulf-market brands.

## Facts
- Designers: Boutros Fonts (Mourad Boutros, Soulaf Khalifeh).
- Weights: 200, 300, 400, 500, 700, 800, 900 (no 600). Static, no italic.
- Subsets: Arabic and Latin. License: SIL Open Font License.

## Quick start
```css
@import url("https://fonts.googleapis.com/css2?family=Tajawal:wght@400;500;700;800&display=swap");
body { font-family: "Inter", "Tajawal", sans-serif; font-size: 17px; line-height: 1.75; }
.price { font: 800 28px/1 "Tajawal", sans-serif; }
.btn { font-weight: 700; }
```

## Core moves
- Tajawal runs visually small; set body 17 to 18 px where you would set 16 px Latin.
- Strong weights (800, 900) work well for prices, sale banners and thumbnails.
- There is no 600: asking for 600 makes the browser pick 500 or 700. Use 500 or 700 explicitly.
- Line height 1.7 to 1.8 for paragraphs, 1.3 for headings.
- Pair with Inter or Poppins-style geometric Latin; its own Latin is serviceable for short labels.
- Good default for Salla and Shopify store themes targeting Saudi shoppers.

## Pitfalls
- Setting `font-weight: 600` in a design system based on Tajawal. Fix: map semibold tokens to 500 or 700.
- Thin 200 weight on light backgrounds for body. Fix: 400 minimum for reading.
- Loading all 7 weights for a landing page. Fix: 3 weights maximum.

## Done when
- [ ] Weight tokens map only to available weights.
- [ ] Body size adjusted up for its small appearance.
- [ ] Contrast and line height checked on mobile.
