---
id: report-pdf-engines
title: PDF Generation with WeasyPrint, Playwright and ReportLab
category: reports
tags: [pdf, weasyprint, playwright, reportlab, python, node]
summary: Choose and use the right PDF engine: WeasyPrint for CSS print, Playwright for JS-heavy pages, ReportLab for programmatic layouts.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# PDF Generation with WeasyPrint, Playwright and ReportLab

**Use when:** PDFs must be generated in code (server, batch, CI) rather than by hand with headless Edge.

## Quick start
| Need | Engine |
| --- | --- |
| HTML + CSS, page numbers, running headers, no JavaScript | WeasyPrint |
| Page has JS charts or a web app view | Playwright (Chromium) |
| Invoices, labels, thousands of pages, pixel placement | ReportLab |

## Recipe
WeasyPrint (ask first): `pip install weasyprint` (Windows also needs the GTK runtime)
```python
from weasyprint import HTML, CSS
HTML("report.html").write_pdf("report.pdf", stylesheets=[CSS(string="""
@page { size: A4; margin: 18mm 14mm 20mm;
  @bottom-right { content: "Page " counter(page) " of " counter(pages); font: 9px Inter; color: #6F665C }
  @top-left { content: string(chapter); font: 9px Inter } }
h1 { string-set: chapter content() }""")])
```
Playwright (ask first): `pip install playwright && playwright install chromium`
```python
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page()
    pg.goto("http://localhost:8501/report", wait_until="networkidle")
    pg.emulate_media(media="print")
    pg.pdf(path="report.pdf", format="A4", print_background=True,
           margin={"top": "16mm", "bottom": "18mm", "left": "14mm", "right": "14mm"},
           display_header_footer=True, header_template="<span></span>",
           footer_template='<div style="font-size:9px;width:100%;text-align:center">'
                           '<span class="pageNumber"></span> / <span class="totalPages"></span></div>')
    b.close()
```
ReportLab (ask first): `pip install reportlab`
```python
from reportlab.lib.pagesizes import A4
from reportlab.platypus import SimpleDocTemplate, Paragraph, Table, TableStyle, Spacer
from reportlab.lib.styles import getSampleStyleSheet
from reportlab.lib import colors
doc = SimpleDocTemplate("invoice.pdf", pagesize=A4, leftMargin=40, rightMargin=40)
s = getSampleStyleSheet()
t = Table([["Item", "Qty", "SAR"], ["Oud Royal", "2", "480.00"]], colWidths=[300, 60, 100])
t.setStyle(TableStyle([("LINEBELOW", (0,0), (-1,0), 1.5, colors.HexColor("#1A1714")),
                       ("ALIGN", (1,0), (-1,-1), "RIGHT"), ("FONTSIZE", (0,0), (-1,-1), 10)]))
doc.build([Paragraph("Invoice INV-2026-0041", s["Title"]), Spacer(1, 12), t])
```

## Core moves
- WeasyPrint supports `@page` margin boxes, `counter(pages)`, `string-set` and Arabic shaping via Pango. No JavaScript.
- Playwright `pdf()` works only in Chromium and only headless. Wait for `networkidle` or a ready flag.
- ReportLab needs `pdfmetrics.registerFont(TTFont("Plex", "IBMPlexSansArabic-Regular.ttf"))` for non-Latin text, plus reshaping for Arabic.
- Compress big outputs (ask first to install qpdf): `qpdf --linearize --object-streams=generate in.pdf out.pdf`.
- Set metadata: title and author help search and accessibility.

## Pitfalls
- WeasyPrint on Windows fails with missing `libgobject`. Install GTK3 runtime or run in WSL or Docker.
- Playwright footers ignore page CSS. Style them inline and set a bottom margin or they are hidden.
- ReportLab Arabic without reshaping prints reversed, unjoined letters.

## Done when
- [ ] Engine chosen from the table above with a reason.
- [ ] Page numbers and margins are correct on every page.
- [ ] Non-Latin text renders joined and in the right order.
