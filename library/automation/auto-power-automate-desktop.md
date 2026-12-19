---
id: auto-power-automate-desktop
title: Power Automate Desktop flows
category: automation
tags: [power-automate, pad, rpa, windows, ui-automation, excel, low-code]
summary: Automate Windows apps, websites, Excel and files with free Power Automate Desktop flows, run them from a shortcut or a schedule.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Power Automate Desktop flows

**Use when:** a repetitive Windows task clicks through a desktop app or website with no API, and the user wants a visual flow they can maintain themselves on Windows 10 or 11.

## Quick start
```powershell
# Preinstalled on Windows 11; on Windows 10:
winget install --id Microsoft.PowerAutomateDesktop -e     # (ask first)
# Web actions need the "Microsoft Power Automate" extension in Edge or Chrome (ask first)
```
1. Open Power Automate, sign in, select **New flow**, name it `DailyReport`.
2. Click **Record**, do the task once, stop, then delete the noise steps the recorder captured.
3. Replace typed values with variables (`%InvoiceFolder%`) and press **Run** to test.

Run a saved flow from a shortcut, a script or Task Scheduler:
```powershell
Start-Process "ms-powerautomate:/console/flow/run?workflowName=DailyReport&source=Other"
# Schedule it daily at 07:00 (ask first)
schtasks /Create /TN "PAD DailyReport" /SC DAILY /ST 07:00 /TR "powershell -NoProfile -Command Start-Process 'ms-powerautomate:/console/flow/run?workflowName=DailyReport&source=Other'"
```

## Core moves
- UI automation: capture elements into the **UI elements** pane, then edit the selector to drop volatile parts (window titles with dates, row indexes) and keep `Name` or `AutomationId`.
- Web automation: **Launch new Microsoft Edge**, then **Populate text field on web page**, **Click link on web page** and **Extract data from web page** to pull a table straight into a datatable.
- Excel: **Launch Excel** (open existing file), **Read from Excel worksheet** with "First line contains column names", loop with **For each** `%CurrentItem['Email']%`, **Write to Excel worksheet**, **Close Excel** with save.
- Files: **Get files in folder** with filter `*.pdf`, then **Rename file(s)** or **Move file(s)**; build paths with `%SpecialFolder%` instead of hard-coded `C:\Users\name`.
- Prefer **Wait for window** or **Wait for web page content** over fixed **Wait** seconds; a 2 second sleep fails on a slow day.
- Split long flows into **subflows** (`Login`, `Export`, `Cleanup`) and call them with **Run subflow**.
- Error handling: set each fragile action's **On error** to retry 3 times at 2 second intervals, wrap risky blocks in **On block error**, and log `%LastError%` from **Get last error** to a file.
- Use the **Run PowerShell script** action for logic the designer makes clumsy (JSON parsing, date math).
- Prefer pure PowerShell (see `auto-powershell-basics`) when the task is files, registry, REST APIs or anything headless; PAD wins only when you must drive a GUI.

## Pitfalls
- Free PAD runs attended only: the user must be signed in and the screen unlocked; unattended and cloud triggers need a paid plan.
- Recorder selectors break when a window title or screen resolution changes; test at the resolution the flow will run at.
- The first URL-triggered run shows a consent prompt; tell the user rather than trying to bypass it.
- Never store passwords as plain text variables; use **Input dialog** at runtime or Windows Credential Manager via a script.
- Excel left open after a failure locks the file; put **Close Excel** in the error path too.

## Done when
- [ ] The flow runs end to end twice in a row with no manual clicks.
- [ ] Selectors survive closing and reopening the target app.
- [ ] Every fragile action has a retry or an error branch that writes a log line.
- [ ] The flow starts from the `ms-powerautomate:` URL or its scheduled task.
