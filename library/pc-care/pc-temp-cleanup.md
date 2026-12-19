---
id: pc-temp-cleanup
title: Temp files and Recycle Bin cleanup
category: pc-care
tags: [windows, cleanup, temp, recycle-bin, disk-space, cleanmgr]
summary: Measure and clear user and system temp folders and the Recycle Bin safely, reporting exactly how much space was freed.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Temp files and Recycle Bin cleanup

**Use when:** the C: drive is low on space, the user asks to "clean my PC", or before a large install.

## Quick start
```powershell
# 1. Measure (read only)
$targets = "$env:TEMP", "$env:WINDIR\Temp"
foreach ($t in $targets) {
  $s = (Get-ChildItem $t -Recurse -Force -File -ErrorAction SilentlyContinue | Measure-Object Length -Sum).Sum
  '{0,-40} {1,8:N2} GB' -f $t, ($s / 1GB)
}
$before = (Get-PSDrive C).Free

# 2. Delete files older than 2 days (ask first; files in use are skipped)
foreach ($t in $targets) {
  Get-ChildItem $t -Recurse -Force -ErrorAction SilentlyContinue |
    Where-Object { -not $_.PSIsContainer -and $_.LastWriteTime -lt (Get-Date).AddDays(-2) } |
    Remove-Item -Force -ErrorAction SilentlyContinue
}

# 3. Report
'{0:N2} GB freed' -f (((Get-PSDrive C).Free - $before) / 1GB)
```

## Core moves
- `C:\Windows\Temp` needs an elevated shell; user temp does not.
- Recycle Bin size: `(New-Object -ComObject Shell.Application).Namespace(10).Items() | Measure-Object -Property Size -Sum`. Show the top items before emptying.
- Empty it: `Clear-RecycleBin -Force` (ask first). This is permanent; confirm the user does not need anything inside.
- Built-in Disk Cleanup with saved choices: `cleanmgr /sageset:1` (user picks boxes once), then `cleanmgr /sagerun:1` (ask first).
- Thumbnail cache rebuilds itself: `Remove-Item "$env:LOCALAPPDATA\Microsoft\Windows\Explorer\thumbcache_*.db" -Force -ErrorAction SilentlyContinue` (ask first).
- Crash dumps: `C:\Windows\Minidump` and `%LOCALAPPDATA%\CrashDumps` are safe to clear after any crash investigation is finished (ask first).
- Windows Update leftovers, DISM and Delivery Optimization are covered in `pc-update-cache-cleanup`; browsers in `pc-browser-cleanup`.

## Pitfalls
- Do not delete `C:\Windows\Prefetch`, `C:\Windows\Installer` or `WinSxS` by hand. The first slows boot, the others break uninstalls and updates.
- An age filter matters: installers running right now keep files in `%TEMP%`. Deleting fresh files can break them.
- "Registry cleaners" and one-click optimizers do more harm than good. Do not install them.
- Downloads is not temp. Never clean it without asking about each big file.

## Done when
- [ ] Space before and after was measured and reported in GB.
- [ ] Only temp files older than the threshold were removed.
- [ ] The Recycle Bin was emptied only after the user confirmed.
- [ ] No errors other than "file in use" skips remained.
