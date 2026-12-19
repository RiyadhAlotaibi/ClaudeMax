---
id: auto-word-pdf
title: Word and PDF automation
category: automation
tags: [word, docx, python-docx, pdf, pypdf, libreoffice, pandoc]
summary: Generate Word documents from templates, convert DOCX to PDF, and merge, split, extract or OCR PDFs with scriptable tools.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Word and PDF automation

**Use when:** producing contracts, certificates or reports from data, converting batches of documents, or reorganizing PDFs.

## Quick start: Word from a template (docxtpl)
```python
# pip install docxtpl python-docx pypdf   (ask first)
from docxtpl import DocxTemplate
doc = DocxTemplate("templates/certificate.docx")      # contains {{ name }}, {{ date }}, {% for r in rows %}
doc.render({"name": "Sara Ahmed", "date": "2026-12-19", "rows": [{"item": "Course", "hours": 12}]})
doc.save("out/certificate-sara.docx")
```
Plain python-docx for documents from scratch:
```python
from docx import Document
d = Document(); d.add_heading("Monthly report", level=1)
d.add_paragraph("Revenue grew 12 percent.")
t = d.add_table(rows=1, cols=2, style="Light Grid Accent 1")
t.rows[0].cells[0].text, t.rows[0].cells[1].text = "Metric", "Value"
d.save("report.docx")
```

## DOCX to PDF
```bash
soffice --headless --convert-to pdf --outdir out/ out/*.docx     # LibreOffice, all platforms
pandoc report.md -o report.docx --reference-doc=brand.docx       # Markdown to branded Word
```
```powershell
# Installed Word (Windows COM)
$w = New-Object -ComObject Word.Application; $w.Visible = $false
try { $d = $w.Documents.Open('C:\out\report.docx'); $d.ExportAsFixedFormat('C:\out\report.pdf', 17); $d.Close($false) }
finally { $w.Quit() }                                             # 17 = wdExportFormatPDF
```

## PDF operations
```python
from pypdf import PdfReader, PdfWriter
w = PdfWriter()
for f in ["cover.pdf", "report.pdf", "appendix.pdf"]: w.append(f)  # merge
w.write("full.pdf")
r = PdfReader("full.pdf"); part = PdfWriter()
for p in r.pages[2:5]: part.add_page(p)                            # pages 3 to 5
part.write("section.pdf")
print(r.pages[0].extract_text()[:500])                              # text extraction
```
```bash
qpdf --split-pages=1 full.pdf page-%d.pdf
pdftotext -layout invoice.pdf -                  # poppler, keeps columns
ocrmypdf -l ara+eng scan.pdf searchable.pdf      # OCR scans, Arabic and English (ask first to install)
```

## Core moves
- Templates keep branding in Word itself; code only fills data. Store them in `templates/`.
- Arabic in Word: set the paragraph to right-to-left in the template; python-docx keeps template styles.
- Batch naming: `out/{date}-{client}-{doc}.pdf`, never overwrite inputs.
- Compress big PDFs: `gswin64c -sDEVICE=pdfwrite -dPDFSETTINGS=/ebook -o small.pdf big.pdf`.
- Encrypted PDFs need the user to supply the password at runtime; do not store it in the script.

## Pitfalls
- LibreOffice conversions can shift fonts if the fonts are missing; install the same fonts or embed them.
- `soffice` fails silently when another LibreOffice window is open; close it or use a separate `-env:UserInstallation`.
- Text extraction from scanned PDFs returns nothing; OCR first.

## Done when
- [ ] Documents render with correct data, fonts and direction.
- [ ] PDFs open, have the right page count, and are searchable when needed.
- [ ] Inputs were not modified; outputs are in a separate folder.
