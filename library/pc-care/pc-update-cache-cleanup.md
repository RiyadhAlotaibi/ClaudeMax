---
id: pc-update-cache-cleanup
title: Windows Update cache and component store cleanup
category: pc-care
tags: [windows, dism, winsxs, softwaredistribution, delivery-optimization, disk-space]
summary: Reclaim gigabytes from the Windows Update download cache, Delivery Optimization and the WinSxS component store with DISM.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Windows Update cache and component store cleanup

**Use when:** updates are stuck or failing, or `C:\Windows` takes far more space than expected (WinSxS above about 10 GB).

## Quick start (elevated PowerShell)
```powershell
# Measure first (read only)
DISM /Online /Cleanup-Image /AnalyzeComponentStore
"{0:N2} GB" -f ((Get-ChildItem C:\Windows\SoftwareDistribution\Download -Recurse -Force -ErrorAction SilentlyContinue |
  Measure-Object Length -Sum).Sum / 1GB)

# Clean superseded components (ask first; safe, takes 5 to 30 minutes)
DISM /Online /Cleanup-Image /StartComponentCleanup
```
`AnalyzeComponentStore` ends with "Component Store Cleanup Recommended : Yes/No". Only run cleanup when it says Yes or space is critical.

## Reset the download cache (fixes many stuck updates)
```powershell
# (ask first) stops update services briefly
Stop-Service wuauserv, bits -Force
Remove-Item C:\Windows\SoftwareDistribution\Download\* -Recurse -Force -ErrorAction SilentlyContinue
Start-Service bits, wuauserv
```

## Core moves
- Delivery Optimization cache (peer download cache): `Get-DeliveryOptimizationStatus` to see it, `Delete-DeliveryOptimizationCache -Force` to clear it (ask first).
- Previous Windows installation (`C:\Windows.old`, often 15 to 30 GB) is removed by Windows after 10 days. To remove now: Settings > System > Storage > Temporary files > Previous Windows installation (ask first). This removes the option to roll back.
- `/ResetBase` adds deeper cleanup: `DISM /Online /Cleanup-Image /StartComponentCleanup /ResetBase` (ask first). After it, installed updates can no longer be uninstalled. Use only on stable systems.
- Never delete files inside `C:\Windows\WinSxS` manually. Explorer overstates its size because of hard links; trust the DISM "Actual Size" figure.
- If DISM reports corruption, continue with `pc-system-file-repair`.
- Old upgrade logs: `C:\$WINDOWS.~BT` and `C:\$Windows.~WS` are cleared by Disk Cleanup "Windows upgrade log files" and "Temporary Windows installation files" (ask first).

## Pitfalls
- Deleting `SoftwareDistribution` entirely (not only `Download`) wipes update history. Keep the DataStore unless instructed by a fix guide.
- Running cleanup while an update is installing corrupts the install. Check `Get-WURebootStatus` or pending reboot first and reboot before cleaning.
- DISM looks frozen at 20 percent or 62.3 percent for minutes. That is normal; do not cancel.

## Done when
- [ ] Space before and after was measured.
- [ ] `AnalyzeComponentStore` now reports cleanup not recommended.
- [ ] Windows Update scans and installs without the earlier error.
- [ ] The user was told if rollback or update uninstall options were removed.
