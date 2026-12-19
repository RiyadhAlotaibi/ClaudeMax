---
id: pc-large-files
title: Find large files and folders
category: pc-care
tags: [disk-space, large-files, folder-size, wiztree, ncdu, du]
summary: Locate the biggest files and folders on Windows, macOS or Linux in minutes and decide what to move, archive or delete.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Find large files and folders

**Use when:** a drive is full and the user does not know why, or before buying more storage.

## Quick start (PowerShell)
```powershell
# Top 30 files over 500 MB in the user profile
Get-ChildItem $env:USERPROFILE -Recurse -File -Force -ErrorAction SilentlyContinue |
  Where-Object Length -gt 500MB | Sort-Object Length -Descending |
  Select-Object -First 30 @{n='GB';e={[math]::Round($_.Length/1GB,2)}}, LastWriteTime, FullName

# Size of each top-level folder
Get-ChildItem $env:USERPROFILE -Directory -Force -ErrorAction SilentlyContinue | ForEach-Object {
  [pscustomobject]@{ GB = [math]::Round(((Get-ChildItem $_.FullName -Recurse -File -Force -ErrorAction SilentlyContinue |
    Measure-Object Length -Sum).Sum)/1GB,2); Folder = $_.FullName }
} | Sort-Object GB -Descending | Select-Object -First 15
```

## macOS and Linux
```bash
du -sh ~/* ~/.??* 2>/dev/null | sort -h | tail -20
find ~ -type f -size +500M -exec ls -lh {} + 2>/dev/null | sort -k5 -h | tail -30
ncdu ~            # interactive, install with apt/brew (ask first)
```

## Core moves
- Fastest on NTFS: WizTree reads the MFT and scans a full drive in seconds. `winget install AntibodySoftware.WizTree` (ask first). WinDirStat is the open-source option: `winget install WinDirStat.WinDirStat` (ask first).
- Usual suspects and the safe action for each:
  - `hiberfil.sys` (equals about 40 percent of RAM): `powercfg /hibernate off` (ask first) disables hibernation and Fast Startup.
  - `node_modules` across old projects: `npx npkill` to review and delete (ask first).
  - Docker: `docker system df`, then `docker system prune` (ask first; removes stopped containers and dangling images).
  - WSL disks: `%LOCALAPPDATA%\Packages\*\LocalState\ext4.vhdx`; compact with `wsl --shutdown` then `Optimize-VHD` (Hyper-V) or `diskpart compact vdisk` (ask first).
  - Phone backups: `%APPDATA%\Apple Computer\MobileSync\Backup`.
  - Game libraries (Steam, Epic): move with the launcher's own "Move install folder" feature.
- Report findings as a table of path, size and suggested action; let the user pick.
- Move instead of delete when unsure: `robocopy "src" "E:\Archive\src" /MOVE /E` (ask first).

## Pitfalls
- `pagefile.sys`, `swapfile.sys` and `System Volume Information` look huge but are managed by Windows. Do not touch them directly.
- OneDrive placeholders report full size even when online-only. Check the cloud icon before counting them.
- Recursing `C:\` without `-ErrorAction SilentlyContinue` floods the screen with access denied errors.

## Done when
- [ ] The top 15 folders and top 30 files are listed with sizes.
- [ ] Each candidate has a suggested action (delete, move, archive, keep).
- [ ] Only user-approved items were removed or moved, and freed space was measured.
