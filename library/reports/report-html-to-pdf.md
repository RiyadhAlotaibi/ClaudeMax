---
id: report-html-to-pdf
title: House-Style HTML Report to PDF
category: reports
tags: [html, pdf, headless-edge, chrome, print-css, house-style]
summary: Build a clean single-file HTML report in the ClaudeMax house style and print it to PDF with headless Edge or Chrome, no extra installs.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# House-Style HTML Report to PDF

**Use when:** the user wants a polished report (audit, summary, status) as a PDF and the machine already has Edge or Chrome. This is the default ClaudeMax report path.

## Quick start
```powershell
# Windows, Edge ships with the OS
& "C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe" --headless=new --disable-gpu `
  --no-pdf-header-footer --print-to-pdf="$PWD\report.pdf" "file:///$($PWD -replace '\\','/')/report.html"
```
```bash
# macOS / Linux
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --no-pdf-header-footer \
  --print-to-pdf=report.pdf "file://$PWD/report.html"
```

## Snippet
```html
<!doctype html><html lang="en" data-theme="shop"><head><meta charset="utf-8">
<style>
:root{--cm-bg:#fff;--cm-surface:#FAF7F2;--cm-ink:#1A1714;--cm-muted:#6F665C;--cm-line:#E9E1D6;
--cm-accent:#B07A45;--cm-accent-2:#8C5A2B;--cm-radius:18px;--cm-shadow:0 8px 30px rgba(26,23,20,.08)}
@page{size:A4;margin:16mm 14mm}
body{font:14px/1.6 Inter,system-ui,sans-serif;color:var(--cm-ink);background:var(--cm-bg);margin:0}
h1{font:400 44px/1.1 "Instrument Serif",Georgia,serif;margin:0 0 8px}
h1 em{color:var(--cm-accent);font-style:italic}
.card{background:var(--cm-surface);border:1px solid var(--cm-line);border-radius:var(--cm-radius);padding:18px 20px}
.pill{display:inline-block;padding:4px 12px;border-radius:999px;background:var(--cm-accent);color:#fff;font-size:12px}
section{break-inside:avoid;margin:22px 0}
*{-webkit-print-color-adjust:exact;print-color-adjust:exact}
</style></head><body>
<span class="pill">December 2026</span>
<h1>Store health, <em>clearly</em></h1>
<section class="card"><h2>Summary</h2><p>Three findings, one decision needed.</p></section>
</body></html>
```

## Core moves
- Keep it one file: inline CSS, fonts as `@font-face` with local files or base64, images as data URIs. A PDF from a single file never breaks on a missing asset.
- `print-color-adjust: exact` is required or Chrome drops backgrounds and the cards print white.
- Use `@page { size: A4; margin: 16mm 14mm }`; use `size: A4 landscape` for wide tables.
- Page breaks: `break-before: page` on chapter headings, `break-inside: avoid` on cards, tables rows and figures.
- `--no-pdf-header-footer` removes the date and file path Chrome adds. Older builds use `--print-to-pdf-no-header`.
- Give charts a fixed height in px and disable animation, otherwise headless print captures a half-drawn chart.
- Add `--virtual-time-budget=5000` when charts render with JavaScript so the page settles before printing.

## Pitfalls
- Relative `file:///` paths with backslashes fail silently. Convert to forward slashes as in the quick start.
- Web fonts from a CDN may not load in time. Bundle the font or add the virtual time budget.
- Dark themes waste toner and look muddy in print. Use `shop` or `gold` for PDFs, `night` only for screens.
- A running Edge instance with the same profile can block headless. Add `--user-data-dir="$env:TEMP\cm-pdf"`.

## Done when
- [ ] The PDF opens, every page has backgrounds and correct fonts.
- [ ] No card, row or chart is split across a page break.
- [ ] No browser header or footer text is printed.
- [ ] File size is under 5 MB for a 10 page report.
