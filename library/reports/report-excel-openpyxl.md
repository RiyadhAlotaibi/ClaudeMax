---
id: report-excel-openpyxl
title: Excel Reports with openpyxl
category: reports
tags: [excel, openpyxl, python, xlsx, formulas, charts]
summary: Generate formatted Excel reports with openpyxl: styled headers, SAR number formats, live formulas, conditional colours and native charts.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Excel Reports with openpyxl

**Use when:** the reader wants to filter, sort or reuse the numbers, so a static PDF is not enough.

## Quick start
Install (ask first): `pip install openpyxl`
```python
from openpyxl import Workbook
from openpyxl.styles import Font, PatternFill, Alignment, Border, Side
from openpyxl.chart import BarChart, Reference
from openpyxl.formatting.rule import CellIsRule
from openpyxl.utils import get_column_letter

wb = Workbook(); ws = wb.active; ws.title = "Sales"
ws.sheet_view.rightToLeft = False          # True for Arabic sheets
head = ["Month", "Orders", "Revenue", "AOV", "Target", "vs Target"]
ws.append(head)
rows = [("Sep", 2810, 301000, 285000), ("Oct", 3170, 349000, 330000), ("Nov", 3870, 412300, 380000)]
for i, (m, o, r, t) in enumerate(rows, start=2):
    ws.append([m, o, r, f"=C{i}/B{i}", t, f"=C{i}/E{i}-1"])
last = ws.max_row
ws.append(["Total", f"=SUM(B2:B{last})", f"=SUM(C2:C{last})", f"=C{last+1}/B{last+1}", f"=SUM(E2:E{last})", f"=C{last+1}/E{last+1}-1"])

hdr = PatternFill("solid", fgColor="B07A45")
for c in ws[1]:
    c.font = Font(bold=True, color="FFFFFF"); c.fill = hdr; c.alignment = Alignment(horizontal="center")
for col in "CDE":
    for c in ws[col][1:]: c.number_format = '#,##0 "SAR"'
for c in ws["F"][1:]: c.number_format = '+0.0%;-0.0%;0.0%'
for c in ws[ws.max_row]: c.font = Font(bold=True); c.border = Border(top=Side("medium"))
ws.conditional_formatting.add(f"F2:F{last}", CellIsRule(operator="lessThan", formula=["0"], font=Font(color="B4413C")))
for i, w in enumerate([12, 10, 16, 12, 16, 12], 1): ws.column_dimensions[get_column_letter(i)].width = w
ws.freeze_panes = "A2"; ws.auto_filter.ref = f"A1:F{last}"

ch = BarChart(); ch.title = "Revenue vs target"; ch.y_axis.title = "SAR"
ch.add_data(Reference(ws, min_col=3, min_row=1, max_row=last), titles_from_data=True)
ch.add_data(Reference(ws, min_col=5, min_row=1, max_row=last), titles_from_data=True)
ch.set_categories(Reference(ws, min_col=1, min_row=2, max_row=last))
ch.width, ch.height = 18, 8
ws.add_chart(ch, "H2")
wb.save("sales-report.xlsx")
```

## Core moves
- Write formulas as strings (`"=SUM(B2:B4)"`) so the sheet stays live. openpyxl does not calculate them; Excel does on open.
- Number formats: `'#,##0 "SAR"'`, `'#,##0.00'`, `'0.0%'`, dates `'yyyy-mm-dd'`.
- Freeze the header row and add an autofilter on every data sheet.
- One sheet per purpose: Summary, Data, Charts, Notes (definitions and source).
- Use `ws.sheet_view.rightToLeft = True` for Arabic workbooks.
- For big data (over 100k rows) use `Workbook(write_only=True)` or `pandas.to_excel(engine="openpyxl")` then style the header only.
- Excel tables: `from openpyxl.worksheet.table import Table; ws.add_table(Table(displayName="Sales", ref="A1:F4"))`.

## Pitfalls
- Reading a file with `data_only=True` returns None for formulas never opened in Excel. Compute values in Python if you need them.
- Loading and saving a workbook with openpyxl drops existing images and some charts. Generate fresh files.
- Column widths are in characters, not pixels.

## Done when
- [ ] Totals are formulas that recalculate when data changes.
- [ ] Header is styled, frozen and filterable.
- [ ] Money and percent columns use proper number formats.
- [ ] A Notes sheet states source, period and definitions.
