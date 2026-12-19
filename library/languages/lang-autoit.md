---
id: lang-autoit
title: AutoIt
category: languages
tags: [autoit, au3, windows, gui-automation, installers, scripting]
summary: Automate Windows GUIs and installers with AutoIt v3: control-based clicks, window waits, @error checks and Au3Check.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# AutoIt

**Use when:** a legacy Windows app or installer has no CLI or API and must be driven by its window controls, or an existing `.au3` script needs fixing.

## Quick start
```text
(ask first) install AutoIt v3 and SciTE4AutoIt3 from the official autoitscript.com site
Run:      AutoIt3.exe script.au3
Check:    Au3Check.exe -q -d -w 1 -w 2 -w 3 script.au3
Compile:  Aut2exe.exe /in script.au3 /out script.exe /x64
Inspect:  Au3Info.exe shows window titles, classes and control IDs
```

## Snippet
```autoit
#include <MsgBoxConstants.au3>
#include <FileConstants.au3>
Opt("MustDeclareVars", 1)
Opt("WinTitleMatchMode", 2)        ; match any substring of the title

Local Const $sTitle = "Setup - MyTool"
Local Const $iTimeout = 30

Local $iPid = Run('"' & @ScriptDir & '\MyToolSetup.exe"')
If @error Then Exit _Fail("could not start installer")

If Not WinWaitActive($sTitle, "", $iTimeout) Then Exit _Fail("setup window not found")
ControlClick($sTitle, "", "[CLASS:Button; TEXT:&Next >]")
WinWait($sTitle, "Ready to Install", $iTimeout)
ControlClick($sTitle, "", "[CLASS:Button; TEXT:&Install]")
WinWait($sTitle, "Completing", 300)
ControlClick($sTitle, "", "[CLASS:Button; TEXT:&Finish]")
ProcessWaitClose($iPid, 60)

Func _Fail($sMsg)
    FileWriteLine(@ScriptDir & "\install.log", @YEAR & "-" & @MON & "-" & @MDAY & " " & $sMsg)
    Return 1
EndFunc
```

## Core moves
- `Opt("MustDeclareVars", 1)` and `Local`/`Global` on every variable; run Au3Check before shipping.
- Prefer `ControlClick`, `ControlSetText`, `ControlGetText` with control IDs from Au3Info over `MouseClick` coordinates.
- Always wait: `WinWait`, `WinWaitActive`, `ControlCommand(..., "IsEnabled")` with a timeout.
- Check `@error` right after any call that can fail; it resets on the next function call.
- Use `#RequireAdmin` only when the target needs elevation, and say why in a comment.
- Log to a file with timestamps so unattended runs can be audited.

## Pitfalls
- Coordinates and `Send` keystrokes break with different DPI, language or theme; use controls.
- Running a script that installs software or changes settings is a system change (ask first).
- Compiled AutoIt executables are often flagged by antivirus; sign the binary or distribute source.
- Window titles change between app versions and languages (Arabic vs English UI); match on class or partial text.
- `Sleep` based timing makes flaky runs; replace with waits plus timeouts.

## Done when
- [ ] Au3Check passes with no warnings.
- [ ] Every wait has a timeout and a logged failure path.
- [ ] Script tested on a clean VM or user profile, not only the dev machine.
- [ ] No hard-coded screen coordinates remain.
