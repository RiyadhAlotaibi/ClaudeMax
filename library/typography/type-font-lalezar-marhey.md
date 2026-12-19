---
id: type-font-lalezar-marhey
title: Lalezar and Marhey (bold display fonts)
category: typography
tags: [lalezar, marhey, arabic, display, headline, playful, ofl]
summary: Use Lalezar for heavy poster-style Arabic headlines and Marhey for playful rounded display text, with the right sizes and pairings.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Lalezar and Marhey

**Use when:** you need loud, attention-grabbing Arabic display type for thumbnails, sale banners, posters, food and kids brands.

## Facts
| | Lalezar | Marhey |
| --- | --- | --- |
| Designer | Borna Izadpanah | Nur Syamsi, Bustanul Arifin |
| Styles | one weight (400, very heavy) | variable `wght` 300 to 700 |
| Character | condensed, heavy, vintage Persian poster feel | rounded, bouncy, friendly |
| Scripts | Arabic (incl. Persian), Latin, Latin Ext., Vietnamese | Arabic, Latin, Latin Ext. |
| License | SIL OFL | SIL OFL |

## Quick start
```html
<link href="https://fonts.googleapis.com/css2?family=Lalezar&family=Marhey:wght@300..700&display=swap" rel="stylesheet">
<h1 style="font:400 120px/1.15 'Lalezar';color:#C8F58A">خصم ٥٠٪</h1>
<h2 style="font:600 64px/1.4 'Marhey';color:#C2577A">حلويات العيد</h2>
```

## Core moves
- Lalezar: 1 to 5 words, 48 px and above; perfect for YouTube thumbnails and price tags.
- Marhey: kids, desserts, games, friendly app onboarding; weight 500 to 700 for titles.
- Pair both with a calm reading font (IBM Plex Sans Arabic, Tajawal) for everything else.
- Add outline or shadow for thumbnails: `-webkit-text-stroke: 4px #0B0B0C; paint-order: stroke fill`.
- Lalezar supports Persian letters, so it works for Persian campaigns too.

## Pitfalls
- Two loud display fonts in one design. Fix: one display font per layout.
- Lalezar at small sizes where counters close. Fix: 32 px minimum.
- `font-weight: bold` on Lalezar causing faux bold smear. Fix: keep weight 400; it is already heavy.

## Done when
- [ ] Display font used only for short headlines.
- [ ] Readability checked at thumbnail size (about 320 px wide).
- [ ] No synthesized bold on Lalezar.
