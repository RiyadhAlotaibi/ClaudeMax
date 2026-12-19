---
id: type-numerals
title: Numerals (Arabic-Indic vs Latin digits)
category: typography
tags: [numerals, digits, arabic-indic, persian-digits, intl, numberformat]
summary: Choose and format Western or Arabic-Indic digits consistently, normalize user input, and handle separators, percent and currency.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Numerals (Arabic-Indic vs Latin digits)

**Use when:** displaying numbers, prices, dates or phone numbers in Arabic, Persian or Urdu, or parsing numbers users type on Arabic keyboards.

## The digit sets
| Set | Digits | Unicode |
| --- | --- | --- |
| Western (Latin) | 0123456789 | U+0030 to U+0039 |
| Arabic-Indic | ٠١٢٣٤٥٦٧٨٩ | U+0660 to U+0669 |
| Extended Arabic-Indic (Persian, Urdu) | ۰۱۲۳۴۵۶۷۸۹ | U+06F0 to U+06F9 (4, 5, 6 differ in shape) |
Arabic separators: decimal ٫ U+066B, thousands ٬ U+066C, percent ٪ U+066A.

## Quick start
```js
new Intl.NumberFormat("ar-SA-u-nu-latn").format(1234.5);   // "1,234.5"
new Intl.NumberFormat("ar-SA-u-nu-arab").format(1234.5);   // "١٬٢٣٤٫٥"
new Intl.NumberFormat("fa").format(1234.5);                // "۱٬۲۳۴٫۵"
// Normalize input before parsing (Number("١٢٣") is NaN in JS)
const toLatin = s => s.replace(/[\u0660-\u0669]/g, d => d.charCodeAt(0) - 0x0660)
                      .replace(/[\u06F0-\u06F9]/g, d => d.charCodeAt(0) - 0x06F0);
```
```python
int("١٢٣")  # 123, Python accepts any Unicode decimal digits
"2026".translate(str.maketrans("0123456789", "٠١٢٣٤٥٦٧٨٩"))  # "٢٠٢٦"
```

## Core moves
- Always pass the numbering system explicitly (`-u-nu-latn` or `-u-nu-arab`); `ar-SA` defaults differ between runtimes and ICU versions.
- Pick one system per product and use it everywhere: prices, dates, counters, charts. Many Saudi apps and stores use Western digits; formal and government print often uses Arabic-Indic.
- Normalize all user input (phone, OTP, quantity, ID) to Western digits before validation and storage.
- Store numbers as numbers, format only at display time.
- Use `font-variant-numeric: tabular-nums` for tables and prices so columns align.
- Phone numbers: keep LTR order inside RTL text with `dir="ltr"`.

## Pitfalls
- Regex `\d` failing on Arabic-Indic digits in JS (it matches only 0 to 9). Fix: normalize first or use `\p{Nd}` with the `u` flag.
- Mixing digit systems in one screen. Fix: one formatter helper used everywhere.
- Fonts without Arabic-Indic glyphs falling back to another font. Fix: confirm the font covers U+0660 to U+0669.

## Done when
- [ ] One numbering system chosen and applied through a shared formatter.
- [ ] All numeric input normalized before validation.
- [ ] Tables use tabular figures.
