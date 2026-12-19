---
id: pc-bloatware-removal
title: Uninstall bloatware safely
category: pc-care
tags: [windows, bloatware, appx, winget, uninstall, debloat]
summary: Remove preinstalled trial apps and Store packages one by one with Appx and winget, keeping critical components and a way back.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Uninstall bloatware safely

**Use when:** a new PC ships with trials, games and OEM extras, or the Start menu is full of apps the user never opens.

## Quick start
```powershell
# Store apps for this user (read only)
Get-AppxPackage | Where-Object { -not $_.IsFramework -and $_.SignatureKind -ne 'System' } |
  Sort-Object Name | Select-Object Name, Version, Publisher | Format-Table -AutoSize

# Desktop apps
winget list | Out-Host

# Restore point before removals (ask first)
Checkpoint-Computer -Description 'Before debloat' -RestorePointType MODIFY_SETTINGS
```
Remove one at a time after the user picks from the list:
```powershell
Get-AppxPackage *Clipchamp* | Remove-AppxPackage                 # (ask first)
winget uninstall --id "McAfee.WebAdvisor" --silent                # (ask first)
```

## Core moves
- Common safe removals: trial antivirus (McAfee, Norton), Candy Crush and other games, Clipchamp, Solitaire, Disney+, Spotify preinstall, OEM "support" duplicates the user does not use.
- Never remove: `Microsoft.WindowsStore`, `Microsoft.DesktopAppInstaller` (that is winget), `Microsoft.VCLibs*`, `Microsoft.NET.Native*`, `Microsoft.UI.Xaml*`, `Microsoft.SecHealthUI` (Windows Security), `Microsoft.WindowsTerminal`, `Microsoft.StorePurchaseApp`.
- Prevent reinstall for new user profiles: `Get-AppxProvisionedPackage -Online | Where-Object DisplayName -like '*Clipchamp*' | Remove-AppxProvisionedPackage -Online` (ask first, elevated).
- OEM utilities that control hardware (fan profiles, keyboard backlight, battery charge limit) stay unless the user confirms they do not need them.
- Bring an Appx app back: `winget install --id 9P1J8S7CCWWT --source msstore` (Clipchamp example) or reinstall from the Store page.
- Re-register a broken built-in app: `Get-AppxPackage -AllUsers Microsoft.WindowsCalculator | ForEach-Object { Add-AppxPackage -DisableDevelopmentMode -Register "$($_.InstallLocation)\AppXManifest.xml" }` (ask first).
- Trial antivirus: uninstall from Settings > Apps so Defender turns back on; confirm with `Get-MpComputerStatus`.

## Pitfalls
- Downloaded "debloat" scripts often remove the Store, Xbox services needed by Game Pass, or disable updates. Do not run them; remove by name instead.
- `Remove-AppxPackage -AllUsers` on a shared PC removes apps for others. Ask each user.
- Uninstalling Edge or WebView2 breaks Widgets, Teams and many apps. Leave them.

## Done when
- [ ] The user approved a written list of apps to remove.
- [ ] A restore point exists from before removal.
- [ ] Each removal succeeded and Windows Security, Store and winget still work.
- [ ] A short list of what was removed is saved or shown for future reference.
