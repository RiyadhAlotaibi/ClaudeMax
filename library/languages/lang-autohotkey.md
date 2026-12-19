---
id: lang-autohotkey
title: AutoHotkey v2
category: languages
tags: [autohotkey, ahk, windows, hotkeys, automation, desktop]
summary: Automate Windows with AutoHotkey v2: hotkeys, hotstrings, window control, context-sensitive #HotIf and compiled tools.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# AutoHotkey v2

**Use when:** the user wants keyboard shortcuts, text expansion, window management or repetitive desktop clicks on Windows, faster than building an app.

## Quick start
```text
(ask first) install: winget install AutoHotkey.AutoHotkey
Save as tools.ahk (UTF-8), double-click to run, tray icon > Reload after edits.
Compile: Ahk2Exe.exe /in tools.ahk /out tools.exe
Run at login: put a shortcut in shell:startup (ask first)
```

## Snippet
```autohotkey
#Requires AutoHotkey v2.0
#SingleInstance Force
SendMode "Input"
SetTitleMatchMode 2

; Ctrl+Alt+N: open or focus Notepad
^!n:: {
    if WinExist("ahk_exe notepad.exe")
        WinActivate
    else
        Run "notepad.exe"
}

; Text expansion: type ;sig then space
::;sig::Riyadh Alotaibi - RiyadhShop

; Win+Up: center the active window at 1280x800
#Up:: {
    x := (A_ScreenWidth - 1280) // 2, y := (A_ScreenHeight - 800) // 2
    WinMove x, y, 1280, 800, "A"
}

; Only inside VS Code: F1 saves all
#HotIf WinActive("ahk_exe Code.exe")
F1::Send "^ks"   ; Ctrl+K then S
#HotIf

; Ctrl+Alt+R: reload this script
^!r::Reload
```

## Core moves
- First line `#Requires AutoHotkey v2.0` so v1 never runs the file by mistake.
- v2 is expression-based: `x := 5`, strings in quotes, functions called with parentheses or command style without commas before the first argument.
- Hotkey modifiers: `^` Ctrl, `!` Alt, `+` Shift, `#` Win; multi-line hotkeys use `{ }`.
- Target windows by `ahk_exe`, `ahk_class` or title; use Window Spy (from the tray menu) to read them.
- Wait instead of sleeping blindly: `WinWaitActive("Title",, 5)` returns 0 on timeout.
- Context hotkeys with `#HotIf WinActive(...)`, closed by a bare `#HotIf`.
- Build small GUIs with `MyGui := Gui()`, `MyGui.Add("Edit", "w300")`, `MyGui.Show()`.

## Pitfalls
- Copying v1 code (`MsgBox, Hello`, `%var%` everywhere) fails in v2; port it or keep it in a v1-only file.
- A non-elevated script cannot send keys to an admin window; run the script elevated only if needed (ask first).
- Hotkeys that overlap system or app shortcuts (Win+L, Ctrl+C) cause confusion; pick unused combos.
- Fixed `Sleep` timings break on slower PCs; wait for windows or controls.
- Compiled `.exe` files can trigger antivirus false positives; sign them or share the `.ahk` source.

## Done when
- [ ] Script starts without errors and shows one tray icon (`#SingleInstance Force`).
- [ ] Each hotkey tested in the target app and does nothing elsewhere if scoped.
- [ ] No fixed sleeps where a `WinWait` would work.
- [ ] Hotkey list documented in a comment at the top.
