---
id: brand-minimal-look
title: Minimal brand look
category: brand-design
tags: [minimal, shop, whitespace, grid, clean]
summary: Build a calm minimal look with one accent, a strict 8 px grid, two typefaces and lots of white space, as in the shop theme.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Minimal brand look

**Use when:** the brand wants to feel clean, honest and modern: stores, clinics, studios, SaaS, everyday products. The house `shop` theme (RiyadhShop white and warm bronze) is the reference.

## Quick start
```css
[data-theme="shop"] { --cm-bg:#FFFFFF; --cm-surface:#FAF7F2; --cm-ink:#1C1A17; --cm-muted:#6B6660;
  --cm-line:#ECE7DF; --cm-accent:#A8763E; --cm-accent-2:#8A5A2B; --cm-radius:20px;
  --cm-shadow:0 10px 30px -12px rgba(28,26,23,.18); }
.btn { border-radius: 999px; padding: 14px 28px; background: var(--cm-ink); color: #fff; }
.card { background: var(--cm-surface); border-radius: var(--cm-radius); box-shadow: var(--cm-shadow); }
```

## Core moves
- One accent color used for at most 10 percent of the surface; all else neutrals.
- 8 px spacing scale: 8, 16, 24, 32, 48, 64, 96, 128. Section padding 96 to 128 px on desktop.
- Two typefaces maximum (Inter + Instrument Serif for Latin, IBM Plex Sans Arabic for Arabic), 3 weights total.
- Clear hierarchy through size and space rather than color or boxes.
- Photos on plain light backgrounds, consistent angle and lighting.
- Remove before adding: every element must earn its place; delete decorative lines that do not group or separate.
- Accent text uses #8A5A2B (5.87:1 on white); #A8763E is for fills and large text only (3.94:1).

## Pitfalls
- Minimal becoming empty and unclear. Fix: keep strong headlines and obvious buttons.
- Low-contrast grey text for elegance. Fix: muted text at least #6B6660 on white (5.68:1).
- Too many card styles. Fix: one card, one button, one input style.

## Done when
- [ ] Single accent color, neutrals elsewhere.
- [ ] All spacing on the 8 px scale.
- [ ] Two typefaces, passing contrast on all text.
