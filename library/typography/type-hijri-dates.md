---
id: type-hijri-dates
title: Hijri dates (Umm al-Qura)
category: typography
tags: [hijri, umm-al-qura, calendar, intl, dates, saudi]
summary: Display and convert Hijri dates with the Umm al-Qura calendar in JS and Python, alongside Gregorian, with correct formatting.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Hijri dates (Umm al-Qura)

**Use when:** showing Hijri dates in Saudi products, documents, invoices, certificates or campaign calendars.

## Calendars
- `islamic-umalqura`: the official Saudi Umm al-Qura calendar. Use this for Saudi audiences.
- `islamic-civil` / `islamic-tbla`: tabular arithmetic calendars, can differ by a day or two.
- Religious dates (start of Ramadan, Eid) are confirmed by official moon sighting announcements and may differ from the computed date.

## Quick start
```js
const d = new Date(2026, 11, 19);
new Intl.DateTimeFormat("ar-SA-u-ca-islamic-umalqura-nu-latn", { day: "numeric", month: "long", year: "numeric" }).format(d);
// "10 رجب 1448 هـ"
new Intl.DateTimeFormat("en-u-ca-islamic-umalqura", { dateStyle: "long" }).format(d);
// "Rajab 10, 1448 AH"
// Parts, for custom layouts:
new Intl.DateTimeFormat("ar-SA-u-ca-islamic-umalqura", { month: "long" }).formatToParts(d);
```
```python
# (ask first: pip install hijridate)
from hijridate import Gregorian, Hijri
h = Gregorian(2026, 12, 19).to_hijri()     # Hijri(1448, 7, 10)
print(h.month_name("ar"), h.year)          # رجب 1448
print(Hijri(1448, 9, 1).to_gregorian())    # 2027-02-08
```
`hijridate` (formerly `hijri-converter`) supports Umm al-Qura dates from 1343 to 1500 AH (1924 to 2077).

## Core moves
- Store dates as Gregorian UTC timestamps; convert to Hijri only for display.
- Show both when useful: "10 رجب 1448 هـ الموافق 19 ديسمبر 2026 م" (هـ for Hijri, م for Gregorian).
- Month names: محرم، صفر، ربيع الأول، ربيع الآخر، جمادى الأولى، جمادى الآخرة، رجب، شعبان، رمضان، شوال، ذو القعدة، ذو الحجة.
- Date pickers: offer a Hijri mode or show the Hijri equivalent under the Gregorian picker.
- Use the user's time zone (`Asia/Riyadh`, UTC+3) when deciding which day it is.

## Pitfalls
- Using `islamic` (astronomical) and getting a different day than official Saudi documents. Fix: `islamic-umalqura`.
- Hard-coding Ramadan or Eid dates from the computed calendar in marketing. Fix: "expected" wording until officially announced.
- Converting at midnight UTC and shifting the day for Saudi users. Fix: convert in `Asia/Riyadh`.

## Done when
- [ ] Umm al-Qura calendar used explicitly.
- [ ] Storage is Gregorian UTC; Hijri is display only.
- [ ] Dual-date format agreed and consistent.
