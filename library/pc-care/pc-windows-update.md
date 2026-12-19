---
id: pc-windows-update
title: Windows Update from PowerShell
category: pc-care
tags: [windows, windows-update, pswindowsupdate, com, patching, kb]
summary: List, download and install Windows updates from PowerShell with the Microsoft.Update.Session COM API or the PSWindowsUpdate module.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Windows Update from PowerShell

**Use when:** the user wants the system updated, Settings shows errors, or updates must be checked on a schedule without clicking through the UI.

## Quick start (no install needed, COM API)
```powershell
$session  = New-Object -ComObject Microsoft.Update.Session
$searcher = $session.CreateUpdateSearcher()
$result   = $searcher.Search("IsInstalled=0 and IsHidden=0 and Type='Software'")
$result.Updates | Select-Object Title, @{n='KB';e={$_.KBArticleIDs -join ','}},
  MsrcSeverity, IsDownloaded, @{n='MB';e={[math]::Round($_.MaxDownloadSize/1MB)}}
```
Install what was found (elevated shell):
```powershell
# (ask first) downloads and installs all listed updates
$coll = New-Object -ComObject Microsoft.Update.UpdateColl
foreach ($u in $result.Updates) { if (-not $u.EulaAccepted) { $u.AcceptEula() }; [void]$coll.Add($u) }
$dl = $session.CreateUpdateDownloader(); $dl.Updates = $coll; $dl.Download()
$in = $session.CreateUpdateInstaller();  $in.Updates = $coll; $r = $in.Install()
"ResultCode: $($r.ResultCode)  RebootRequired: $($r.RebootRequired)"   # 2 = succeeded
```

## PSWindowsUpdate module
```powershell
Install-Module PSWindowsUpdate -Scope CurrentUser        # (ask first)
Get-WindowsUpdate                                        # list
Install-WindowsUpdate -AcceptAll -IgnoreReboot -Verbose  # (ask first)
Get-WUHistory -Last 20 | Select-Object Date, Title, Result
Get-WURebootStatus
Hide-WindowsUpdate -KBArticleID KB5000000                # (ask first) block one bad update
```

## Core moves
- Driver updates use the same search with `Type='Driver'`; review them separately (`pc-driver-updates`).
- Kick the built-in client without any module: `UsoClient StartScan` then open `start ms-settings:windowsupdate`.
- Installed KBs: `Get-HotFix | Sort-Object InstalledOn -Descending | Select-Object -First 15`.
- Pending reboot check: `Test-Path 'HKLM:\SOFTWARE\Microsoft\Windows\CurrentVersion\WindowsUpdate\Auto Update\RebootRequired'`.
- Stuck updates: run `pc-update-cache-cleanup`, then `DISM /Online /Cleanup-Image /RestoreHealth`.
- Update failure codes: `0x800f0922` (reserved partition or VPN), `0x80070643` (install error, often WinRE), `0x8024402c` (proxy or network).

## Pitfalls
- Running the COM install in a non-elevated shell gives `0x80240044`. Use Run as administrator.
- Never reboot automatically; ask the user and let them save work.
- Feature updates (new Windows version) are large and change the system a lot. Install them only on explicit request.
- Avoid scripts that disable Windows Update services "for speed". Security patches matter more.

## Done when
- [ ] The search returns zero pending software updates, or only ones the user chose to skip.
- [ ] `Get-WUHistory` or `Get-HotFix` shows the new KBs as installed.
- [ ] The user knows whether a reboot is pending.
