---
name: device
description: Fast device control on Windows - open apps, folders and URLs, list and focus windows, take screenshots, read and set the clipboard, find installed browsers, show notifications, stop a process or lock the PC, through one script instead of slow clicking. Use when the user asks to open, run, show, switch to, screenshot or control something on their computer.
---

<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Device control

Script: `skills/device/scripts/device.ps1` under the plugin root (two folders above this skill's base directory).

```powershell
$d = "<plugin-root>/skills/device/scripts/device.ps1"
powershell -NoProfile -ExecutionPolicy Bypass -File $d info
powershell -NoProfile -ExecutionPolicy Bypass -File $d open-url https://github.com
powershell -NoProfile -ExecutionPolicy Bypass -File $d open-app notepad
powershell -NoProfile -ExecutionPolicy Bypass -File $d open-folder "D:\Projects"
powershell -NoProfile -ExecutionPolicy Bypass -File $d windows
powershell -NoProfile -ExecutionPolicy Bypass -File $d focus "Visual Studio Code"
powershell -NoProfile -ExecutionPolicy Bypass -File $d screenshot "C:\temp\shot.png"
powershell -NoProfile -ExecutionPolicy Bypass -File $d clip-get
powershell -NoProfile -ExecutionPolicy Bypass -File $d clip-set "text"
powershell -NoProfile -ExecutionPolicy Bypass -File $d browsers
powershell -NoProfile -ExecutionPolicy Bypass -File $d notify "Build finished"
powershell -NoProfile -ExecutionPolicy Bypass -File $d kill <process-name>    # ask first
powershell -NoProfile -ExecutionPolicy Bypass -File $d lock                   # ask first
```

## Choosing the fastest way

1. A command line tool or script (this one, `winget`, `git`, `gh`, `ffmpeg`): fastest and exact.
2. A browser tool for anything on a website (see `claudemax:browser`).
3. Screen control (screenshot, click, type) only for desktop apps that have no other way in. Batch actions and take a screenshot only when you need to see.

## Rules

- Read what is on screen before claiming anything about it. `windows` and `screenshot` are cheap.
- Ask before closing apps, stopping processes, locking, or anything that could lose unsaved work.
- Screenshots can show private things. Save them to a temp folder, use them, and do not upload them anywhere.
- On macOS and Linux use the platform equivalents (`open`, `xdg-open`, `screencapture`, `wmctrl`, `pbcopy`), the same rules apply.
