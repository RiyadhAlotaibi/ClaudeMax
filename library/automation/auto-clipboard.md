---
id: auto-clipboard
title: Clipboard automation
category: automation
tags: [clipboard, get-clipboard, pbcopy, xclip, wl-copy, text-transform]
summary: Read, transform and write the clipboard from scripts on every OS, for quick text cleanups, without logging sensitive content.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Clipboard automation

**Use when:** the user wants a one-key transform of copied text (clean spaces, convert case, make a table), or a script should hand its result to the clipboard for pasting.

## Quick start
```powershell
# Windows
Get-Clipboard                                  # read text
"Build passed at $(Get-Date -f HH:mm)" | Set-Clipboard
Get-Content .\report.md -Raw | Set-Clipboard   # copy a file's content
Set-Clipboard -Path .\logo.png                 # copy a file object (paste in Explorer)
```
```bash
# macOS
pbpaste | tr -s ' ' | pbcopy
# Linux X11 and Wayland
xclip -selection clipboard -o | sort -u | xclip -selection clipboard
wl-paste | sed 's/[[:space:]]*$//' | wl-copy
```

## Recipes (PowerShell)
```powershell
# Trim lines and remove empty ones
(Get-Clipboard) | ForEach-Object { $_.Trim() } | Where-Object { $_ } | Set-Clipboard

# Copied spreadsheet cells (tab separated) -> Markdown table
$rows = Get-Clipboard | Where-Object { $_ } | ForEach-Object { '| ' + ($_ -split "`t" -join ' | ') + ' |' }
$sep  = '|' + (' --- |' * (($rows[0] -split '\|').Count - 2))
@($rows[0], $sep) + ($rows | Select-Object -Skip 1) | Set-Clipboard

# Arabic-Indic digits to Latin digits
$map = @{ [char]0x0660='0';[char]0x0661='1';[char]0x0662='2';[char]0x0663='3';[char]0x0664='4'
          [char]0x0665='5';[char]0x0666='6';[char]0x0667='7';[char]0x0668='8';[char]0x0669='9' }
-join ((Get-Clipboard -Raw).ToCharArray() | ForEach-Object { if ($map.ContainsKey($_)) { $map[$_] } else { $_ } }) | Set-Clipboard
```

## Core moves
- Images: Windows PowerShell 5.1 supports `Get-Clipboard -Format Image` and `.Save('shot.png')`; in PowerShell 7 use `Add-Type -AssemblyName System.Windows.Forms; [System.Windows.Forms.Clipboard]::GetImage()` from an STA thread (`pwsh -STA`).
- Bind a transform to a hotkey with AutoHotkey (`auto-autohotkey`) or a macOS Shortcut (`auto-macos-shortcuts`).
- Windows clipboard history: `Win+V` (the user enables it in Settings > System > Clipboard).
- Python cross-platform: `pip install pyperclip` (ask first), then `pyperclip.copy(text)` and `pyperclip.paste()`.
- Keep a transform idempotent: running it twice gives the same result.

## Pitfalls
- The clipboard often holds passwords and tokens from password managers. Never log, save or send clipboard content to a remote service; clear it after sensitive use with `Set-Clipboard -Value $null`.
- Rich text and HTML formats are lost when writing plain text. Warn when the user copied formatted content.
- Line endings: Windows uses CRLF. Normalize with `-replace "`r`n", "`n"` before processing on mixed systems.

## Done when
- [ ] The transform works on a sample the user copied.
- [ ] Nothing from the clipboard is written to logs or files unless the user asked.
- [ ] The result pastes correctly in the target app.
