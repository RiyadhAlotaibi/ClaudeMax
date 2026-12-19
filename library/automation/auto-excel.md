---
id: auto-excel
title: Excel automation with openpyxl and COM
category: automation
tags: [excel, openpyxl, pandas, com, xlsx, spreadsheets]
summary: Create, read and format Excel workbooks with openpyxl and pandas, and drive installed Excel through COM to refresh, recalculate and export.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Excel automation with openpyxl and COM

**Use when:** building a formatted report workbook, cleaning many sheets, or refreshing pivot and Power Query data on a schedule.

## Quick start: openpyxl (no Excel needed)
```python
# pip install openpyxl pandas   (ask first)
from openpyxl import Workbook, load_workbook
from openpyxl.styles import Font, PatternFill, Alignment
from openpyxl.utils import get_column_letter

wb = Workbook(); ws = wb.active; ws.title = "Sales"
ws.append(["Date", "Product", "Qty", "Price", "Total"])
rows = [("2026-12-01", "Oud", 3, 120.0), ("2026-12-02", "Musk", 5, 45.5)]
for i, (d, p, q, pr) in enumerate(rows, start=2):
    ws.append([d, p, q, pr, f"=C{i}*D{i}"])
for c in ws[1]:
    c.font = Font(bold=True, color="FFFFFF"); c.fill = PatternFill("solid", fgColor="22C9A0")
    c.alignment = Alignment(horizontal="center")
for col in "DE":
    for cell in ws[col][1:]: cell.number_format = '#,##0.00 "SAR"'
ws.freeze_panes = "A2"; ws.auto_filter.ref = ws.dimensions
for i, w in enumerate([12, 18, 8, 12, 14], start=1): ws.column_dimensions[get_column_letter(i)].width = w
# ws.sheet_view.rightToLeft = True   # Arabic sheets
wb.save("sales.xlsx")

values = load_workbook("sales.xlsx", data_only=True)   # cached results, None until Excel recalculates
```

## pandas for data work
```python
import pandas as pd
df = pd.read_excel("raw.xlsx", sheet_name=None)          # dict of all sheets
all_rows = pd.concat(df.values(), ignore_index=True)
with pd.ExcelWriter("summary.xlsx", engine="openpyxl") as xw:
    all_rows.groupby("Product")["Total"].sum().to_excel(xw, sheet_name="By product")
```

## COM (installed Excel, Windows)
```powershell
$xl = New-Object -ComObject Excel.Application
$xl.Visible = $false; $xl.DisplayAlerts = $false
try {
  $wb = $xl.Workbooks.Open('C:\Reports\dashboard.xlsx')
  $wb.RefreshAll(); $xl.CalculateUntilAsyncQueriesDone(); $xl.CalculateFull()
  $wb.ExportAsFixedFormat(0, 'C:\Reports\dashboard.pdf')   # 0 = PDF
  $wb.Save(); $wb.Close($false)
} finally { $xl.Quit(); [void][Runtime.InteropServices.Marshal]::ReleaseComObject($xl) }
```

## Core moves
- openpyxl writes formulas but never calculates them; open in Excel or use COM `CalculateFull` when values are needed.
- Keep raw data, calculations and presentation on separate sheets.
- Large files: `load_workbook(path, read_only=True)` streams rows; `write_only=True` for big exports.
- `.xlsm` macros survive only with `load_workbook(path, keep_vba=True)`.
- Dates: write real `datetime` objects, not strings, so filters and pivots work.

## Pitfalls
- Saving over the user's original file. Write to a new name, or back up first.
- COM leaves `EXCEL.EXE` running if `Quit` is skipped; the `finally` block prevents it.
- Merged cells and complex styles in templates can be lost by openpyxl. Test with a copy.

## Done when
- [ ] The workbook opens without repair prompts.
- [ ] Headers, number formats, widths and freeze panes are set.
- [ ] Formulas show correct values after recalculation.
- [ ] The original input file is unchanged.
