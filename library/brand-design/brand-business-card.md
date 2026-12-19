---
id: brand-business-card
title: Business card
category: brand-design
tags: [business-card, print, vcard, qr, bilingual]
summary: Design print-ready bilingual business cards with correct trim, bleed and safe margins, plus a vCard QR code.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Business card

**Use when:** making a personal or company business card for print, Arabic on one side and English on the other.

## Sizes
| Standard | Trim | With 3 mm bleed |
| --- | --- | --- |
| ISO / common in KSA and Europe | 85 x 55 mm | 91 x 61 mm |
| Also common in KSA | 90 x 50 mm | 96 x 56 mm |
| US | 3.5 x 2 in (88.9 x 50.8 mm) | 3.75 x 2.25 in |

Safe margin: keep text 4 mm inside the trim.

## Quick start
```python
# vCard QR (ask first: pip install "qrcode[pil]")
import qrcode
vcard = "\n".join([
  "BEGIN:VCARD", "VERSION:3.0",
  "N:Alotaibi;Riyadh", "FN:Riyadh Alotaibi",
  "ORG:RiyadhShop", "TEL;TYPE=CELL:+966500000000",
  "EMAIL:hello@example.com", "URL:https://example.com", "END:VCARD"])
qrcode.make(vcard, error_correction=qrcode.constants.ERROR_CORRECT_M, box_size=20, border=4).save("vcard-qr.png")
```
Print the QR at least 18 mm wide, dark on light, with its 4-module quiet zone.

## Core moves
- Front: logo and name only, lots of space. Back: details, QR, social handle.
- Arabic side right-aligned with `dir="rtl"`; phone numbers and emails stay LTR.
- Name 9 to 11 pt, details 7 to 8 pt minimum; nothing under 6 pt.
- Finishes: matte 350 to 400 gsm stock, spot UV or gold foil on the logo for luxury looks (foil needs a separate 100 percent K vector layer).
- Export PDF/X-4 (or X-1a if the printer asks) with bleed and crop marks, fonts embedded or outlined.
- Use the house palette CMYK values; avoid rich black for small text (100 K only).

## Pitfalls
- Background color stopping at the trim line. Fix: extend to the bleed edge.
- Thin gold text on dark stock that disappears. Fix: foil or bold weights at 9 pt+.
- QR pointing to a URL that may change. Fix: point to a domain you control with a redirect.

## Done when
- [ ] Document is trim size plus 3 mm bleed each side, CMYK, 300 dpi images.
- [ ] Text is 4 mm inside trim and at least 7 pt.
- [ ] QR scans from a printed proof.
- [ ] PDF/X exported with crop marks.
