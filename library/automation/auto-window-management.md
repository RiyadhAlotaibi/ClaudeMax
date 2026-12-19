---
id: auto-window-management
title: Window management automation
category: automation
tags: [windows, window-layout, user32, fancyzones, wmctrl, applescript]
summary: Find, focus, move and resize windows from scripts on Windows, macOS and Linux to restore a working layout in one command.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Window management automation

**Use when:** the user wants a saved layout (editor left, browser right), to bring an app to the front before a keyboard step, or to tidy windows on multiple monitors.

## Quick start (Windows, PowerShell)
```powershell
Add-Type @'
using System; using System.Runtime.InteropServices;
public static class Win {
  [DllImport("user32.dll")] public static extern bool SetForegroundWindow(IntPtr h);
  [DllImport("user32.dll")] public static extern bool ShowWindow(IntPtr h, int cmd);
  [DllImport("user32.dll")] public static extern bool MoveWindow(IntPtr h, int x, int y, int w, int hgt, bool repaint);
}
'@
# List windows with titles
Get-Process | Where-Object MainWindowTitle | Select-Object Id, ProcessName, MainWindowTitle

# Put VS Code on the left half and Edge on the right half of a 1920x1080 screen
$code = (Get-Process Code | Where-Object MainWindowTitle | Select-Object -First 1).MainWindowHandle
$edge = (Get-Process msedge | Where-Object MainWindowTitle | Select-Object -First 1).MainWindowHandle
[Win]::ShowWindow($code, 9) | Out-Null          # 9 = restore if minimized
[Win]::MoveWindow($code, 0, 0, 960, 1040, $true) | Out-Null
[Win]::MoveWindow($edge, 960, 0, 960, 1040, $true) | Out-Null
[Win]::SetForegroundWindow($code) | Out-Null
```
Screen size: `Add-Type -AssemblyName System.Windows.Forms; [System.Windows.Forms.Screen]::AllScreens | Select-Object DeviceName, WorkingArea`.

## macOS and Linux
```bash
# macOS (needs Accessibility permission for the terminal, granted by the user)
osascript -e 'tell application "Safari" to activate' \
          -e 'tell application "System Events" to tell process "Safari" to set {position, size} of front window to {{960, 25}, {960, 1050}}'
# Linux X11
wmctrl -l                                  # list windows
wmctrl -a "Visual Studio Code"             # focus by title
wmctrl -r :ACTIVE: -e 0,0,0,960,1040       # gravity,x,y,w,h
```

## Core moves
- Simple focus without P/Invoke: `(New-Object -ComObject WScript.Shell).AppActivate('Notepad')` returns True when found.
- ShowWindow codes: 3 maximize, 6 minimize, 9 restore.
- Keyboard snaps are often enough: `Win+Left`, `Win+Right`, `Win+Up`; Windows 11 Snap Layouts with `Win+Z`.
- Persistent zones without scripting: PowerToys FancyZones (`winget install Microsoft.PowerToys`, ask first).
- Use `WorkingArea` (excludes the taskbar) rather than full bounds for sizes.
- High-DPI screens: the script sees scaled or physical pixels depending on DPI awareness; test on the real monitor and adjust.

## Pitfalls
- Windows blocks `SetForegroundWindow` from background processes; the taskbar icon flashes instead. Run from an active terminal or use `AppActivate`.
- Electron apps (VS Code, Teams) have several processes; pick the one with a `MainWindowTitle`.
- Wayland sessions on Linux do not support `wmctrl`; use the compositor's own tools (for example `swaymsg`, GNOME extensions).

## Done when
- [ ] Target windows are found by process and title.
- [ ] The layout script places them correctly on the actual screen.
- [ ] It works when windows start minimized.
