---
id: brand-certificate
title: Certificates
category: brand-design
tags: [certificate, a4, batch, pdf, verification, qr]
summary: Design elegant A4 certificates and generate hundreds of personalised PDFs from a CSV with a verification QR.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Certificates

**Use when:** issuing certificates for courses, awards, attendance or appreciation, one-off or in bulk.

## Quick start
- A4 landscape 297 x 210 mm. Border 12 to 18 mm. Center axis composition.
- Content order: issuer logo, title ("شهادة شكر وتقدير" / "Certificate of Achievement"), "presented to", recipient name (largest), reason line, date, signatures, serial and QR.

```python
# certificates.py (ask first: pip install playwright && playwright install chromium)
import csv
from playwright.sync_api import sync_playwright
tpl = open("certificate.html", encoding="utf-8").read()
with sync_playwright() as p:
    page = p.chromium.launch().new_page()
    for row in csv.DictReader(open("names.csv", encoding="utf-8-sig")):
        html = tpl.replace("{{name}}", row["name"]).replace("{{serial}}", row["serial"])
        page.set_content(html); page.evaluate("document.fonts.ready")
        page.pdf(path=f"out/{row['serial']}.pdf", width="297mm", height="210mm", print_background=True)
```

## Core moves
- Name in a display face: Aref Ruqaa or Amiri Bold for Arabic, Instrument Serif for Latin, sized so the longest name in the CSV still fits (test it).
- Ornament: thin double border or an SVG guilloche pattern in royal gold #D4AF37 on ivory #FAF7F2.
- Verification: serial `CM-2026-000123` plus QR to `https://example.com/verify/CM-2026-000123`.
- Signatures as transparent PNG or SVG, with name and title printed under each line.
- Dates in both calendars when needed (see type-hijri-dates).
- Save CSV as UTF-8 so Arabic names survive (`utf-8-sig` handles Excel files).

## Pitfalls
- Long names overflowing. Fix: auto-shrink font size in JS until `scrollWidth <= clientWidth`.
- Arabic names garbled from a CSV saved as ANSI. Fix: save as "CSV UTF-8" in Excel.
- Background missing in PDF. Fix: `print_background=True`.

## Done when
- [ ] Template tested with the shortest and longest names.
- [ ] Every PDF has a unique serial and working verification QR.
- [ ] Fonts embedded and print colors checked.
