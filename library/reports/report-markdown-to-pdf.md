---
id: report-markdown-to-pdf
title: Markdown to PDF
category: reports
tags: [markdown, pdf, pandoc, css, arabic, documentation]
summary: Convert Markdown to house-style PDF with pandoc and a CSS file, including tables, code, table of contents and Arabic RTL.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Markdown to PDF

**Use when:** the report is written as Markdown (notes, READMEs, Claude output) and needs to become a shareable PDF.

## Quick start
Install pandoc (ask first): `winget install --id JohnMacFarlane.Pandoc` or `brew install pandoc`
```bash
# 1. Markdown to standalone HTML with the house CSS and a TOC
pandoc report.md -s --toc --toc-depth=2 --css=report.css --embed-resources \
  --metadata title="Store audit, December 2026" -o report.html
# 2. HTML to PDF with headless Edge or Chrome (see report-html-to-pdf), or directly:
pandoc report.md -s --css=report.css --pdf-engine=weasyprint -o report.pdf
```
`report.css` minimum:
```css
@page{size:A4;margin:18mm 16mm}
body{font:14px/1.65 Inter,"IBM Plex Sans Arabic",sans-serif;color:#1A1714;max-width:none}
h1,h2{font-family:"Instrument Serif",Georgia,serif;font-weight:400}
h1{font-size:40px}h2{font-size:26px;border-bottom:1px solid #E9E1D6;padding-bottom:4px;break-after:avoid}
table{border-collapse:collapse;width:100%;font-variant-numeric:tabular-nums}
th,td{border-bottom:1px solid #E9E1D6;padding:6px 8px;text-align:start}
code,pre{font-family:"JetBrains Mono",Consolas,monospace;font-size:12px}
pre{background:#FAF7F2;border-radius:14px;padding:12px;white-space:pre-wrap}
blockquote{border-inline-start:3px solid #B07A45;margin-inline:0;padding-inline-start:14px;color:#6F665C}
```
Arabic document: add `-M lang=ar -M dir=rtl` so pandoc writes `<html lang="ar" dir="rtl">`.

## Core moves
- `--embed-resources` (pandoc 3) inlines CSS and images so the HTML is one portable file.
- Use pipe tables in Markdown; pandoc keeps alignment from the colon syntax (`---:` right-aligns numbers).
- Page breaks: put `<div style="break-after:page"></div>` between chapters.
- Front matter YAML (`title`, `author`, `date`) feeds the title block.
- Syntax highlighting: `--highlight-style=tango` for light print.
- No pandoc available: Node alternative (ask first) `npx md-to-pdf report.md --stylesheet report.css`.

## Pitfalls
- `--pdf-engine` defaults to LaTeX and fails without it. Name `weasyprint` or go through HTML.
- Relative image paths break when running from another folder. Run pandoc from the Markdown folder or use `--resource-path`.
- Wide code lines overflow the page. `white-space: pre-wrap` in CSS fixes it.

## Done when
- [ ] PDF has the house fonts, colours and a working TOC.
- [ ] Tables align numbers right.
- [ ] Arabic files render RTL.
