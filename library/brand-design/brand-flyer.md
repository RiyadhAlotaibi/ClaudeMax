---
id: brand-flyer
title: Flyers and brochures
category: brand-design
tags: [flyer, brochure, trifold, a5, dl, print]
summary: Lay out A5, DL and tri-fold flyers with correct panel widths, fold-aware content and an offer that converts.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Flyers and brochures

**Use when:** making hand-out flyers, door-drop leaflets or folded brochures for a store, clinic, event or offer.

## Formats
| Format | Trim | Notes |
| --- | --- | --- |
| A5 | 148 x 210 mm | most common single flyer |
| A6 | 105 x 148 mm | postcard, inserts in parcels |
| DL | 99 x 210 mm | fits a DL envelope and racks |
| Tri-fold A4 | 297 x 210 mm | panels 100 / 100 / 97 mm (folding-in panel is narrower) |

## Quick start
- Front: offer or promise + image + logo. Back: details, map or steps, QR, contact.
- Tri-fold reading order when opened: cover, inside flap, then the three inner panels; plan content per panel.
- Outside sheet of a Latin roll fold, left to right: flap (97 mm), back cover, front cover. Arabic mirrors it: front cover, back cover, flap. Fold a paper dummy and number the panels before designing.

```css
/* Latin outside sheet; for Arabic use dir="rtl" so the grid mirrors automatically */
.trifold { width:297mm; height:210mm; display:grid; grid-template-columns:97mm 100mm 100mm; }
.trifold > section { padding: 8mm; box-sizing: border-box; }
```

## Core moves
- One offer per flyer, with a deadline ("حتى 31 ديسمبر") and a scannable QR to a landing page with UTM tags.
- Headline 24 to 40 pt on A5, body 9 to 11 pt.
- Keep text 4 mm from folds and trim; images can cross folds, text should not.
- Paper: 130 to 170 gsm gloss for flyers, 150 gsm silk for tri-folds (score before folding if heavier).
- Bleed 3 mm, CMYK, 300 dpi, PDF/X export.

## Pitfalls
- All three tri-fold panels equal width, so the flap buckles. Fix: make the folding-in panel 2 to 3 mm narrower.
- Arabic brochure panels in left-to-right order. Fix: fold a paper dummy and number panels before designing.
- Too many offers. Fix: one main offer, maximum two supporting points.

## Done when
- [ ] Panel widths match the fold type and reading direction.
- [ ] Single clear offer with a deadline and tracked QR.
- [ ] Print PDF has bleed and no text over folds.
