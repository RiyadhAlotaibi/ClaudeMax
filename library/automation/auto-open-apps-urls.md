---
id: auto-open-apps-urls
title: Opening apps, files and URLs from scripts
category: automation
tags: [start-process, open, xdg-open, launch, uri-schemes, ms-settings]
summary: Launch apps, documents, URLs, settings pages and folders from PowerShell, macOS or Linux scripts, with arguments and wait control.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Opening apps, files and URLs from scripts

**Use when:** a workflow should open the right tools at once ("start my work day"), or a script must open a result file or a settings page for the user.

## Quick start (Windows)
```powershell
Start-Process 'https://github.com'                                  # default browser
Start-Process msedge -ArgumentList '--new-window','https://claude.ai'
Start-Process code -ArgumentList '.'                                # VS Code in current folder
Start-Process "$env:USERPROFILE\Desktop\report.pdf"                 # default app for the file
Start-Process explorer.exe -ArgumentList "/select,`"$PWD\out.csv`"" # folder with file selected
Start-Process 'ms-settings:windowsupdate'                           # a Settings page
$p = Start-Process notepad -PassThru -Wait                          # wait until closed
```

## macOS and Linux
```bash
open https://github.com                 # macOS default browser
open -a "Visual Studio Code" .          # app by name
open -R ~/Desktop/out.csv               # reveal in Finder
xdg-open https://github.com             # Linux desktop default
gtk-launch org.gnome.Nautilus.desktop   # launch by desktop entry
```

## Recipe: "start my work day"
```powershell
$work = @(
  @{ File = 'wt.exe';  Args = @('-d', 'D:\Projects\site') },
  @{ File = 'code';    Args = @('D:\Projects\site') },
  @{ File = 'https://github.com/notifications' }
)
foreach ($w in $work) { if ($w.Args) { Start-Process $w.File -ArgumentList $w.Args } else { Start-Process $w.File } ; Start-Sleep -Milliseconds 400 }
```

## Core moves
- Useful URI schemes: `ms-settings:` pages (`display`, `bluetooth`, `storagesense`, `privacy-webcam`), `mailto:`, `tel:`, `ms-screenclip:` (snip tool), `shell:startup`, `shell:downloads`.
- Find an app's executable or alias: `Get-Command code`, `Get-StartApps | Where-Object Name -like '*Teams*'` (gives the AppID for Store apps: `Start-Process "shell:AppsFolder\$AppID"`).
- Run elevated: `Start-Process pwsh -Verb RunAs` triggers UAC; the user approves (ask first).
- Hidden helper process: `Start-Process pwsh -ArgumentList '-File','job.ps1' -WindowStyle Hidden`.
- Check before launching twice: `if (-not (Get-Process code -ErrorAction SilentlyContinue)) { Start-Process code }`.

## Pitfalls
- Arguments with spaces need their own quotes inside `-ArgumentList` strings. Pass an array of separate arguments.
- Opening URLs from untrusted text (emails, web pages) can lead to phishing. Only open URLs the user gave or the script defines.
- `Start-Process` returns immediately; add `-Wait` when the next step needs the app to finish.

## Done when
- [ ] Each app, file or URL opens with the intended arguments.
- [ ] Elevation, if any, was approved by the user.
- [ ] Duplicate launches are avoided.
