---
id: brand-invoice-design
title: Invoice design (with Saudi e-invoice QR)
category: brand-design
tags: [invoice, zatca, vat, qr, tlv, bilingual, pdf]
summary: Design clear bilingual invoices with VAT totals and generate the ZATCA phase 1 TLV base64 QR for simplified tax invoices.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Invoice design

**Use when:** designing invoice or receipt templates for a store or service, especially Saudi businesses that charge 15 percent VAT.

## Layout
1. Header: logo, title "فاتورة ضريبية مبسطة / Simplified Tax Invoice" (or "فاتورة ضريبية / Tax Invoice" for B2B), invoice number, issue date and time.
2. Seller: name, address, VAT number, CR number. Buyer block for B2B invoices.
3. Items table: description, quantity, unit price, VAT rate, VAT amount, line total.
4. Totals: subtotal excluding VAT, VAT 15 percent, total including VAT, in bold.
5. QR code (bottom corner, at least 25 mm), payment details, thank-you line.

## Quick start: phase 1 QR (TLV, base64)
```python
import base64, qrcode  # (ask first: pip install "qrcode[pil]")
def tlv(tag, value):
    b = value.encode("utf-8")
    return bytes([tag, len(b)]) + b
payload = b"".join([
    tlv(1, "متجر الرياض"),            # seller name
    tlv(2, "300000000000003"),         # VAT number
    tlv(3, "2026-12-19T10:30:00Z"),    # timestamp
    tlv(4, "115.00"),                  # total with VAT
    tlv(5, "15.00"),                   # VAT total
])
qrcode.make(base64.b64encode(payload).decode()).save("invoice-qr.png")
```
Phase 2 (integration) adds signed fields and must come from a ZATCA-compliant e-invoicing solution; treat this snippet as the phase 1 format and design aid.

## Core moves
- Numbers align to the decimal point in a tabular font: `font-variant-numeric: tabular-nums`.
- Use the Saudi Riyal sign (U+20C1, Unicode 17) only where the font supports it; otherwise use the official SVG symbol or "ر.س / SAR".
- Arabic columns right-aligned, numbers keep Latin digits if the brand uses them consistently (see type-numerals).
- One accent color for the total row; everything else neutral for cheap printing.
- Generate PDFs from HTML with `page.pdf(format="A4", print_background=True)` in Playwright.

## Pitfalls
- Total that does not equal subtotal + VAT after rounding. Fix: round per line to 2 decimals, then sum.
- QR too small or low contrast on thermal receipts. Fix: black on white, at least 25 mm.
- Missing VAT number or invoice timestamp. Fix: required fields checklist in the template.

## Done when
- [ ] All legal fields (seller, VAT number, date and time, totals, VAT amount) are present.
- [ ] QR decodes to the correct TLV values.
- [ ] Totals reconcile and align by decimal point.
