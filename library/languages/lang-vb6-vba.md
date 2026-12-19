---
id: lang-vb6-vba
title: Visual Basic 6 and VBA
category: languages
tags: [vba, vb6, excel, office, macros, automation, legacy]
summary: Write and maintain VBA macros for Excel, Word and Access, and legacy VB6 code, with Option Explicit, error handling and fast range work.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Visual Basic 6 and VBA

**Use when:** automating Excel, Word, Outlook or Access with macros, fixing a legacy VB6 app, or
planning a migration to VB.NET, C#, Office Scripts or Python.

## Quick start
- Open the editor with `Alt+F11`, insert a Module, save the workbook as `.xlsm`.
- Enable "Trust access to the VBA project object model" only if you export modules (ask first).
- Run a macro with `F5`, step with `F8`, inspect with the Immediate window (`Ctrl+G`, `? expr`).

```vba
Option Explicit

Public Sub SummarizeSales()
    Dim ws As Worksheet, lastRow As Long, data As Variant, i As Long
    Dim total As Currency

    On Error GoTo Fail
    Application.ScreenUpdating = False
    Application.Calculation = xlCalculationManual

    Set ws = ThisWorkbook.Worksheets("Sales")
    lastRow = ws.Cells(ws.Rows.Count, "A").End(xlUp).Row
    data = ws.Range("A2:C" & lastRow).Value          ' one read into an array

    For i = 1 To UBound(data, 1)
        If data(i, 2) = "RiyadhShop" Then total = total + data(i, 3)
    Next i
    ws.Range("E1").Value = total

Cleanup:
    Application.Calculation = xlCalculationAutomatic
    Application.ScreenUpdating = True
    Exit Sub
Fail:
    MsgBox "Error " & Err.Number & ": " & Err.Description, vbExclamation
    Resume Cleanup
End Sub
```

## Core moves
- `Option Explicit` at the top of every module (Tools, Options, Require Variable Declaration).
- Read and write ranges as arrays (`.Value` to a Variant) instead of looping cell by cell: 100x faster.
- Turn off `ScreenUpdating`, `EnableEvents` and set manual calculation during bulk work, restore in cleanup.
- Fully qualify objects: `ThisWorkbook.Worksheets("Sales").Range("A1")`, not `Range("A1")`.
- Use `Currency` or `Decimal` (via `CDec`) for money; `Long` not `Integer` (16-bit) for counters.
- Export modules (`.bas`, `.cls`) to text and keep them in git; tools like Rubberduck add tests and linting.
- 64-bit Office: declare API calls with `PtrSafe` and `LongPtr`.

## Pitfalls
- `Select` and `Activate` everywhere make macros slow and fragile; work with object references.
- `On Error Resume Next` left on hides every later failure; reset with `On Error GoTo 0`.
- Macros from email attachments are a top malware vector; never enable content in files you did not expect.
- VB6 runtime is unsupported on new platforms; plan migration for anything business critical.

## Done when
- [ ] Every module has `Option Explicit` and a single error handler with cleanup.
- [ ] Macro runs on a copy of the real file in under the agreed time.
- [ ] Modules exported to source control.
