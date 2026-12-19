---
id: shop-vat-zatca
title: VAT 15% and ZATCA E-Invoicing (Fatoorah)
category: ecommerce
tags: [vat, zatca, fatoorah, e-invoicing, qr-code, tax, saudi]
summary: Apply Saudi VAT 15% correctly and issue ZATCA-compliant e-invoices: required fields, TLV QR code generation and Phase 2 integration.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# VAT 15% and ZATCA E-Invoicing (Fatoorah)

**Use when:** a Saudi store issues invoices, needs VAT calculations, or must comply with ZATCA e-invoicing.

## Quick start
VAT maths (prices VAT-inclusive):
```python
from decimal import Decimal, ROUND_HALF_UP
def split_vat(gross: Decimal, rate=Decimal("0.15")):
    net = (gross / (1 + rate)).quantize(Decimal("0.01"), ROUND_HALF_UP)
    return net, gross - net                         # (net, vat)
print(split_vat(Decimal("240.00")))                # (208.70, 31.30)
```
Simplified invoice QR code (TLV, base64), Phase 1 fields:
```python
import base64
from datetime import datetime, timezone
def tlv(tag, value):
    b = value.encode("utf-8")
    return bytes([tag, len(b)]) + b
def zatca_qr(seller, vat_no, ts, total, vat):
    data = tlv(1, seller) + tlv(2, vat_no) + tlv(3, ts) + tlv(4, f"{total:.2f}") + tlv(5, f"{vat:.2f}")
    return base64.b64encode(data).decode()
qr = zatca_qr("مؤسسة متجر الرياض", "310123456700003",
              datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"), 240.00, 31.30)
# Render qr as a QR image, e.g. pip install qrcode (ask first): qrcode.make(qr).save("qr.png")
```

## Core moves
- Registration: mandatory when taxable sales exceed SAR 375,000 in 12 months; voluntary from SAR 187,500. VAT numbers are 15 digits starting and ending with 3.
- Tax invoice (B2B) vs simplified tax invoice (B2C). Online stores mostly issue simplified invoices with the QR code.
- Required content includes: seller name and VAT number, invoice number (sequential), date and time, items with quantity, unit price, VAT rate and amount, total excluding VAT, VAT total, total including VAT. Arabic is required; bilingual is allowed.
- Phase 1 (Generation, since Dec 2021): invoices generated electronically by a compliant system with QR; no handwritten or editable Word or Excel invoices.
- Phase 2 (Integration): rolled out in waves by revenue. In scope businesses produce UBL 2.1 XML invoices with cryptographic stamp, hash chain and extended QR (tags 6 to 9), onboard each device or solution with ZATCA (CSID), report simplified invoices within 24 hours and clear tax invoices before sharing. Check the ZATCA portal for your wave date.
- Salla, Zid and Shopify apps offer ZATCA-compliant invoicing; prefer them over building Phase 2 yourself.
- Credit notes for refunds reference the original invoice number; never edit an issued invoice.
- Keep invoices and records for at least 6 years.
- File VAT returns monthly (turnover over SAR 40 million) or quarterly, and reconcile store sales with returns.

## Pitfalls
- Computing VAT per line and per total differently causes halala mismatches. Round per line, sum lines, and show the same totals everywhere.
- Shipping fees are taxable too; include them in VAT.
- Using a non-compliant invoice generator. ZATCA penalties apply per violation.
- This playbook is guidance, not tax advice. Confirm specifics with a licensed accountant or ZATCA.

## Done when
- [ ] VAT shown and calculated consistently, shipping included.
- [ ] QR decodes to the correct 5 fields (scan with the ZATCA verification app).
- [ ] Phase 2 wave status checked and the invoicing solution chosen.
- [ ] Credit note flow exists for refunds.
