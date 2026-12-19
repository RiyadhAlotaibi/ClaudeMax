---
id: report-word-docx
title: Word Reports with python-docx
category: reports
tags: [word, docx, python-docx, tables, rtl, templates]
summary: Generate editable Word reports with python-docx: styles, headings, tables, images, page breaks and Arabic RTL paragraphs.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Word Reports with python-docx

**Use when:** the recipient will edit, comment or track changes, or an organisation requires .docx.

## Quick start
Install (ask first): `pip install python-docx`
```python
from docx import Document
from docx.shared import Pt, RGBColor, Cm
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.oxml.ns import qn
from docx.oxml import OxmlElement

doc = Document()                      # or Document("house-template.docx")
st = doc.styles["Normal"]; st.font.name = "Inter"; st.font.size = Pt(11)
st.element.rPr.rFonts.set(qn("w:cs"), "IBM Plex Sans Arabic")   # font for Arabic runs
for s in doc.sections: s.left_margin = s.right_margin = Cm(2)

h = doc.add_heading("Monthly report, November 2026", level=0)
h.runs[0].font.color.rgb = RGBColor(0xB0, 0x7A, 0x45)
doc.add_paragraph("Revenue reached SAR 412,300, up 18% on October.")

t = doc.add_table(rows=1, cols=3); t.style = "Light List Accent 1"
for cell, text in zip(t.rows[0].cells, ["Month", "Orders", "Revenue (SAR)"]): cell.text = text
for m, o, r in [("Oct", 3170, 349000), ("Nov", 3870, 412300)]:
    c = t.add_row().cells; c[0].text = m; c[1].text = f"{o:,}"; c[2].text = f"{r:,}"
    for x in c[1:]: x.paragraphs[0].alignment = WD_ALIGN_PARAGRAPH.RIGHT

doc.add_picture("revenue.png", width=Cm(16))
doc.add_page_break()

def rtl(par):
    pPr = par._p.get_or_add_pPr(); b = OxmlElement("w:bidi"); b.set(qn("w:val"), "1"); pPr.append(b)
    for run in par.runs:
        r = OxmlElement("w:rtl"); r.set(qn("w:val"), "1"); run._r.get_or_add_rPr().append(r)
    par.alignment = WD_ALIGN_PARAGRAPH.RIGHT
p = doc.add_paragraph("ارتفعت الإيرادات إلى 412,300 ريال."); rtl(p)
doc.save("report.docx")
```

## Core moves
- Start from a styled template (`Document("house-template.docx")`) made once in Word: fonts, heading colours, margins, header logo.
- Use built-in heading styles so Word builds a table of contents (References, Table of Contents).
- Insert charts as 200 dpi PNG at 16 cm width for A4 with 2 cm margins.
- Repeat a table header row on new pages: set `w:tblHeader` on the first row via `OxmlElement`.
- Arabic needs both `w:bidi` on the paragraph and `w:rtl` on runs, plus a `w:cs` font.
- Convert to PDF (ask first): `soffice --headless --convert-to pdf report.docx`, or Word via `docx2pdf`.

## Pitfalls
- Table style names must exist in the document. Print `[s.name for s in doc.styles]` to check.
- Setting `font.name` alone does not change Arabic text. Set `w:cs` as above.
- python-docx cannot update fields (TOC, page numbers). They refresh when the user presses F9 or prints.

## Done when
- [ ] Headings use built-in styles and the TOC updates.
- [ ] Tables have right-aligned numbers and a repeating header.
- [ ] Arabic paragraphs read right to left with correct font.
