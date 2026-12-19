---
id: auto-screenshot-powershell
title: Screenshots from PowerShell with System.Drawing
category: automation
tags: [screenshot, powershell, system-drawing, screencapture, grim, dpi]
summary: Capture the full desktop, one monitor or a region to PNG from PowerShell with no tools installed, plus macOS and Linux equivalents.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Screenshots from PowerShell with System.Drawing

**Use when:** a script must record what the screen looked like (before and after an automation step, a bug report, a timed capture).

## Quick start (Windows PowerShell 5.1 or pwsh on Windows)
```powershell
Add-Type -AssemblyName System.Windows.Forms, System.Drawing
Add-Type -MemberDefinition '[DllImport("user32.dll")] public static extern bool SetProcessDPIAware();' -Name Dpi -Namespace Native
[Native.Dpi]::SetProcessDPIAware() | Out-Null       # capture real pixels on scaled displays

function Save-Screenshot {
  param([string]$Path = "$env:USERPROFILE\Pictures\shot-$(Get-Date -f yyyyMMdd-HHmmss).png",
        [System.Drawing.Rectangle]$Region = [System.Windows.Forms.SystemInformation]::VirtualScreen)
  $bmp = New-Object System.Drawing.Bitmap $Region.Width, $Region.Height
  $g = [System.Drawing.Graphics]::FromImage($bmp)
  try {
    $g.CopyFromScreen($Region.Left, $Region.Top, 0, 0, $bmp.Size)
    $bmp.Save($Path, [System.Drawing.Imaging.ImageFormat]::Png)
    $Path
  } finally { $g.Dispose(); $bmp.Dispose() }
}

Save-Screenshot                                                        # all monitors
Save-Screenshot -Region ([System.Windows.Forms.Screen]::PrimaryScreen.Bounds)   # primary only
Save-Screenshot -Region ([System.Drawing.Rectangle]::new(100, 100, 800, 600))   # region
```

## macOS and Linux
```bash
screencapture -x ~/Desktop/shot.png          # -x silent; -R x,y,w,h for a region; -T 5 for a delay
grim ~/shot.png                              # Wayland
grim -g "$(slurp)" ~/region.png              # Wayland region pick
import -window root ~/shot.png               # X11, ImageMagick
```

## Core moves
- Timed series: `1..10 | ForEach-Object { Save-Screenshot; Start-Sleep 30 }` for a 5 minute record.
- One window: get its rectangle with the `GetWindowRect` user32 call, or simpler, focus it and capture the region from `auto-window-management`.
- Built-in interactive tool for the user: `Start-Process 'ms-screenclip:'` (Snipping Tool overlay).
- Compress and resize afterwards with `auto-image-batch`.
- Naming with timestamps keeps series sortable and avoids overwrites.

## Pitfalls
- Without `SetProcessDPIAware`, captures on 125 or 150 percent displays are cut off or blurry.
- Screenshots can contain private messages, passwords or banking pages. Capture only what the task needs, store them locally, and tell the user where they are.
- `CopyFromScreen` returns black for DRM-protected video and some GPU-accelerated windows. That is expected.
- PowerShell 7 on macOS or Linux has no `System.Windows.Forms`; use the native tools above.

## Done when
- [ ] PNG files are saved with timestamped names in a known folder.
- [ ] Captures are sharp and complete on the actual display scaling.
- [ ] The user knows where the images are and nothing sensitive was shared.
