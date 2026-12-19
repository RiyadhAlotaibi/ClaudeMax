---
id: report-arabic-rtl
title: Arabic RTL Reports and PDFs
category: reports
tags: [arabic, rtl, pdf, html, typography, bidi]
summary: Produce Arabic right-to-left reports in HTML and PDF with correct shaping, fonts, mixed numbers and mirrored layout.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Arabic RTL Reports and PDFs

**Use when:** the report is written in Arabic, fully or mainly, and must look native, not mirrored English.

## Quick start
```html
<!doctype html>
<html lang="ar" dir="rtl" data-theme="shop"><head><meta charset="utf-8">
<style>
@font-face{font-family:"IBM Plex Sans Arabic";src:url(fonts/IBMPlexSansArabic-Regular.woff2) format("woff2");font-weight:400}
@font-face{font-family:"IBM Plex Sans Arabic";src:url(fonts/IBMPlexSansArabic-Bold.woff2) format("woff2");font-weight:700}
body{font:15px/1.9 "IBM Plex Sans Arabic",Tahoma,sans-serif;color:#1A1714}
h1{font-weight:700;font-size:34px;line-height:1.4}
.card{padding-inline:20px;border-inline-start:4px solid #B07A45}
.num,bdi.n{direction:ltr;unicode-bidi:isolate;font-variant-numeric:tabular-nums}
td.num{text-align:end}
</style></head><body>
<h1>تقرير المبيعات لشهر نوفمبر</h1>
<p>بلغت الإيرادات <bdi class="n">412,300</bdi> ريال، بزيادة <bdi class="n">18%</bdi> عن أكتوبر.</p>
</body></html>
```
Print with headless Edge (see report-html-to-pdf) or WeasyPrint, both shape Arabic correctly.

## Core moves
- Set `lang="ar" dir="rtl"` on `<html>`. Never fake RTL with `text-align: right`.
- Use logical CSS: `margin-inline-start`, `padding-inline`, `inset-inline-end`, `text-align: start/end`. Layout flips automatically.
- Line height 1.8 to 2.0 for Arabic body text, 1.3 to 1.5 for headings. Arabic needs more vertical room than Latin.
- Wrap numbers, codes, URLs and English names in `<bdi>` so "SAR 1,200" or "INV-2026-41" do not scramble.
- Digits: Latin (0-9) is standard in Saudi business reports. Arabic-Indic only if the client asks. Never mix in one document.
- Fonts: IBM Plex Sans Arabic for UI and reports, Noto Naskh Arabic for long reading, Aref Ruqaa or Reem Kufi only for display titles.
- Charts: reverse the time axis and put the value axis on the right (see report-chartjs and report-echarts).
- Do not use letter-spacing on Arabic. It breaks the joining.

## Pitfalls
- Percent and minus signs jump to the wrong side. Isolate the whole token: `<bdi>-3.2%</bdi>`.
- Icons with direction (arrows, chevrons) must be mirrored: `[dir=rtl] .icon-dir { transform: scaleX(-1) }`.
- Python PDF libraries (ReportLab, matplotlib) need `arabic-reshaper` and `python-bidi`. HTML engines do not.
- Bold synthetic weight looks smeared. Ship a real Bold font file.

## Done when
- [ ] Text joins correctly and reads right to left in the PDF.
- [ ] Numbers, dates and codes display in the right order.
- [ ] Layout, icons and charts are mirrored.
- [ ] Only one digit system is used throughout.
