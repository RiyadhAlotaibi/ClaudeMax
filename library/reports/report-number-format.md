---
id: report-number-format
title: Number Formatting (SAR, Arabic Numerals, Dates)
category: reports
tags: [numbers, currency, sar, arabic-numerals, hijri, intl, babel]
summary: Format SAR amounts, percentages, big numbers, Arabic-Indic digits and Hijri dates correctly in JavaScript, Python and Excel.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Number Formatting (SAR, Arabic Numerals, Dates)

**Use when:** any report, store or dashboard shows money, percentages, counts or dates for Saudi readers.

## Quick start
JavaScript:
```javascript
const sarEn = new Intl.NumberFormat("en-SA", { style: "currency", currency: "SAR", maximumFractionDigits: 0 });
sarEn.format(412300);                                   // "SAR 412,300"
new Intl.NumberFormat("ar-SA", { style: "currency", currency: "SAR" }).format(412300);
// Arabic-Indic digits, e.g. "٤١٢٬٣٠٠٫٠٠ ر.س."
new Intl.NumberFormat("ar-SA-u-nu-latn", { style: "currency", currency: "SAR" }).format(412300);
// Arabic text with Latin digits
new Intl.NumberFormat("en", { notation: "compact", maximumFractionDigits: 1 }).format(412300); // "412.3K"
new Intl.NumberFormat("en", { style: "percent", maximumFractionDigits: 1, signDisplay: "exceptZero" }).format(0.18); // "+18%"
new Intl.DateTimeFormat("ar-SA-u-ca-islamic-umalqura-nu-latn", { dateStyle: "long" }).format(new Date("2026-12-19"));
new Intl.DateTimeFormat("en-GB", { dateStyle: "medium" }).format(new Date("2026-12-19"));   // "19 Dec 2026"
```
Python (ask first): `pip install babel`
```python
from babel.numbers import format_currency, format_decimal
format_currency(412300, "SAR", locale="en_SA")            # 'SAR 412,300.00'
format_currency(412300, "SAR", locale="ar_SA")            # Arabic form
f"SAR {412300:,.0f}"                                     # plain and dependable
"{:,.0f}".format(1234567).translate(str.maketrans("0123456789,", "٠١٢٣٤٥٦٧٨٩٬"))
```
Excel number formats: `#,##0 "SAR"`, `#,##0.00 "ر.س"`, `[$-ar-SA]#,##0`, percent `+0.0%;-0.0%`.

## Core moves
- Saudi business documents mostly use Latin digits (0-9). Use Arabic-Indic only on request and never mix in one file.
- Money: 0 decimals in reports and cards, 2 decimals in invoices and accounting.
- Halalas: 1 SAR = 100 halalas. Store money as integer halalas in code; payment APIs such as Moyasar take amounts in halalas.
- Currency label: "SAR 1,200" in English, "1,200 ر.س" or "1,200 ريال" in Arabic. The new Saudi riyal symbol is Unicode U+20C1 (Unicode 17); use it only with a font that has the glyph, otherwise fall back to "SAR" or "ر.س".
- Compact for cards (412.3K or 1.2M), full numbers in tables.
- Dates: ISO `2026-12-19` in data files, "19 Dec 2026" in English text, Hijri with Umm al-Qura calendar when the audience expects it, often shown next to Gregorian.
- Percent points vs percent: "conversion up 0.4 pp (from 2.0% to 2.4%), a 20% relative lift".

## Pitfalls
- `toLocaleString()` without a locale changes output per machine. Always pass the locale.
- Arabic decimal separator is "٫" and thousands "٬". Parsing them back needs translation first (see report-pandas-cleaning).
- Floating point money (0.1 + 0.2). Use integers or `decimal.Decimal`.

## Done when
- [ ] One digit system across the document.
- [ ] Currency, decimals and compact rules applied consistently.
- [ ] Dates use one stated calendar or both side by side.
