---
id: pc-storage-sense
title: Storage Sense automatic cleanup
category: pc-care
tags: [windows, storage-sense, disk-space, automation, onedrive]
summary: Configure Windows Storage Sense to clean temp files, the Recycle Bin, Downloads and OneDrive cache automatically on a schedule.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Storage Sense automatic cleanup

**Use when:** the user wants cleanup to happen by itself, or keeps running out of space on a small SSD.

## Quick start
Open the settings page for the user: `start ms-settings:storagesense`. Recommended choices:
- Automatic user content cleanup: On
- Run Storage Sense: Every week (or "During low free disk space")
- Delete files in my recycle bin if they have been there for over: 30 days
- Delete files in my Downloads folder if they have not been opened for more than: Never (unless the user asks)
- OneDrive content will become online-only if not opened for more than: 30 days

## Read the current policy (read only)
```powershell
$p = 'HKCU:\Software\Microsoft\Windows\CurrentVersion\StorageSense\Parameters\StoragePolicy'
Get-ItemProperty $p | Select-Object '01','2048','04','08','256','32','512'
```
Value map: `01` enabled (1 on), `2048` cadence in days (1, 7, 30, 0 means low disk space), `04` delete temp app files, `08` recycle bin cleanup on, `256` recycle bin age in days, `32` Downloads cleanup on, `512` Downloads age in days.

## Configure by script (ask first)
```powershell
$p = 'HKCU:\Software\Microsoft\Windows\CurrentVersion\StorageSense\Parameters\StoragePolicy'
New-Item $p -Force | Out-Null
Set-ItemProperty $p -Name '01'   -Value 1  -Type DWord   # on
Set-ItemProperty $p -Name '2048' -Value 7  -Type DWord   # weekly
Set-ItemProperty $p -Name '04'   -Value 1  -Type DWord   # temp files
Set-ItemProperty $p -Name '08'   -Value 1  -Type DWord   # recycle bin
Set-ItemProperty $p -Name '256'  -Value 30 -Type DWord   # after 30 days
Set-ItemProperty $p -Name '32'   -Value 0  -Type DWord   # leave Downloads alone
```

## Core moves
- "Clean now" is in Settings > System > Storage > Storage Sense > Run Storage Sense now. Let the user click it.
- Check free space before and after: `Get-Volume -DriveLetter C | Select-Object SizeRemaining, Size`.
- Keep at least 15 percent of an SSD free for performance and updates (about 40 GB on a 256 GB drive).
- Group Policy on managed PCs may lock these settings (`HKLM:\SOFTWARE\Policies\Microsoft\Windows\StorageSense`). Do not override company policy.
- macOS equivalent: Apple menu > System Settings > General > Storage, "Empty Trash Automatically". Linux: enable `systemd-tmpfiles` and `journalctl --vacuum-size=200M` (ask first).

## Pitfalls
- Turning on Downloads cleanup silently deletes installers and documents people forgot to move. Keep it off unless asked.
- OneDrive "online-only" needs internet to reopen files. Warn users who work offline.
- Storage Sense does not touch WinSxS or Windows.old older than its rules. Use `pc-update-cache-cleanup` for those.

## Done when
- [ ] Storage Sense is on with a cadence the user chose.
- [ ] Downloads and OneDrive rules match what the user explicitly agreed to.
- [ ] Free space is at least 15 percent of the drive or a plan exists to get there.
