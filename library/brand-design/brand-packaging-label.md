---
id: brand-packaging-label
title: Packaging label
category: brand-design
tags: [packaging, label, dieline, barcode, print, sfda]
summary: Design product labels on a proper dieline with barcode, bilingual mandatory info and print-ready layers.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Packaging label

**Use when:** designing labels for jars, bottles, boxes, perfume or cosmetics, ready for a label printer or packaging supplier.

## Quick start
1. Get the dieline (cut shape) from the printer as PDF/AI; never draw it from guesses.
2. Put the dieline on its own top layer, as a spot color named `Dieline`, overprint, not printed.
3. Artwork extends 3 mm past the dieline (bleed); text stays 3 mm inside (safe).
4. Add barcode, mandatory info, recycling marks, batch and expiry areas.

```python
# EAN-13 barcode as SVG (ask first: pip install python-barcode)
from barcode import EAN13
from barcode.writer import SVGWriter
EAN13("628000000000", writer=SVGWriter()).save("barcode")  # 628 = GS1 Saudi prefix, check digit added
```
EAN-13 nominal size is 37.29 x 25.93 mm; do not go below 80 percent (29.83 x 20.74 mm) and keep the quiet zones white.

## Core moves
- Hierarchy on the front: brand, product name, variant or flavor, net quantity. Everything else on the back.
- Saudi market: label information must be in Arabic (bilingual is fine); follow the current SFDA labelling regulation for your product type.
- Barcode: black bars on white, never on a gradient or curved too tightly (bottles under 30 mm diameter: rotate bars vertically, "picket fence").
- Leave a blank box for batch number and expiry printed later by the factory inkjet.
- Finish layers: separate artwork layers for spot UV, foil and white ink (for clear labels), each 100 percent of one spot color.
- Mock it up on the real shape (see brand-mockups) before print.

## Pitfalls
- Text crossing a fold or seam. Fix: overlay the dieline fold lines while designing.
- Gold on clear labels without white underprint looks transparent. Fix: add a white ink layer under the colors.
- Barcode scaled too small to fit. Fix: change layout, not the barcode size.

## Done when
- [ ] Dieline layer is separate and set to a non-printing spot color.
- [ ] Bleed 3 mm, safe 3 mm, images 300 dpi CMYK.
- [ ] Barcode verified with a phone scanner on a printed proof.
- [ ] Mandatory Arabic information is complete.
