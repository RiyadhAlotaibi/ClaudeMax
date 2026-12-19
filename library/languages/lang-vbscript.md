---
id: lang-vbscript
title: VBScript
category: languages
tags: [vbscript, wsh, cscript, windows, legacy, migration]
summary: Maintain legacy VBScript safely with cscript, Option Explicit and scoped error handling, and migrate it off before removal.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# VBScript

**Use when:** an old `.vbs` logon script, scheduled task or Office helper must be read, fixed or migrated. Microsoft has deprecated VBScript (an optional Feature on Demand in Windows 11 24H2, planned for removal), so new work belongs in `lang-powershell`.

## Quick start
```bat
cscript //nologo report.vbs C:\Logs        :: console host, output to stdout
cscript //nologo //X report.vbs             :: start under a debugger if one is registered
DISM /Online /Get-Capabilities | findstr /i vbscript   :: check if the feature is present
```

## Snippet
```vbscript
Option Explicit
Dim fso, folder, file, total, count, args
Set args = WScript.Arguments
If args.Count < 1 Then
    WScript.Echo "usage: cscript report.vbs <folder>"
    WScript.Quit 2
End If

Set fso = CreateObject("Scripting.FileSystemObject")
If Not fso.FolderExists(args(0)) Then
    WScript.Echo "missing folder: " & args(0)
    WScript.Quit 1
End If

Set folder = fso.GetFolder(args(0))
total = 0 : count = 0
For Each file In folder.Files
    If LCase(fso.GetExtensionName(file.Name)) = "log" Then
        total = total + file.Size
        count = count + 1
    End If
Next
WScript.Echo count & " log files, " & FormatNumber(total / 1048576, 1) & " MB"
WScript.Quit 0
```
PowerShell replacement of the same logic:
```powershell
$f = Get-ChildItem $args[0] -Filter *.log -File
"{0} log files, {1:N1} MB" -f $f.Count, (($f | Measure-Object Length -Sum).Sum / 1MB)
```

## Core moves
- `Option Explicit` at the top; declare every variable with `Dim`.
- Run with `cscript` for console output; `wscript` shows message boxes and blocks automation.
- Limit `On Error Resume Next` to one call, check `Err.Number`, then restore with `On Error GoTo 0`.
- Return status with `WScript.Quit <code>` so Task Scheduler and callers can see failures.
- Common objects: `Scripting.FileSystemObject`, `WScript.Shell` (`.Run`, `.RegRead`), `ADODB.Connection`.
- Migration map: FSO to `Get-ChildItem`/`Get-Content`, `WScript.Shell.Run` to `Start-Process`, `RegRead` to `Get-ItemProperty`.

## Pitfalls
- A file-wide `On Error Resume Next` hides every bug; scope it tightly.
- Object assignment needs `Set`; forgetting it gives "Object required".
- FSO text methods default to ANSI; open with the Unicode flag (`OpenTextFile(p, 1, False, -1)`) for UTF-16, or use ADODB.Stream for UTF-8.
- Scripts that write the registry or run installers are system changes (ask first).
- After VBScript is removed, `.vbs` scheduled tasks fail silently; inventory them now with `schtasks /query /fo csv /v`.

## Done when
- [ ] Script runs under `cscript //nologo` and exits with meaningful codes.
- [ ] `Option Explicit` present and every `On Error Resume Next` is scoped.
- [ ] A PowerShell equivalent exists or a migration ticket is filed.
- [ ] All callers (tasks, GPO logon scripts) are listed.
