---
id: pc-restore-backup
title: Restore points, File History and robocopy backups
category: pc-care
tags: [backup, restore-point, file-history, robocopy, time-machine, rsync]
summary: Create restore points before risky changes and keep real file backups with File History, robocopy, Time Machine or rsync.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Restore points, File History and robocopy backups

**Use when:** before any driver, registry or cleanup work, or when the user has no backup of their files.

## Quick start: restore points (system settings, not files)
```powershell
Get-ComputerRestorePoint | Select-Object SequenceNumber, Description, CreationTime   # elevated
Enable-ComputerRestore -Drive 'C:\'                                                  # (ask first)
Checkpoint-Computer -Description 'Before ClaudeMax maintenance' -RestorePointType MODIFY_SETTINGS  # (ask first)
```
Windows allows one new restore point per 24 hours by default; a second call silently does nothing. Roll back with `rstrui.exe`, which the user drives.

## File backups (personal files)
File History (built in, external drive): Control Panel > File History > Turn on (ask first), or `control /name Microsoft.FileHistory`.

robocopy mirror to an external drive:
```powershell
$src = "$env:USERPROFILE\Documents"; $dst = "E:\Backup\Documents"
robocopy $src $dst /MIR /L /NJH /NDL /NP          # dry run: /L lists only, changes nothing
robocopy $src $dst /MIR /R:2 /W:5 /XJ /MT:16 /LOG+:E:\Backup\backup.log   # (ask first)
```
- `/MIR` deletes files in the destination that no longer exist in the source. Always dry run with `/L` first and never swap source and destination.
- Exit codes 0 to 7 are success (1 means files copied); 8 or more means failures. Check `$LASTEXITCODE`.

## Core moves
- 3-2-1 rule: 3 copies, 2 different media, 1 off-site (cloud or a drive kept elsewhere).
- Test a restore every month: copy one file back from the backup and open it.
- For versioned, scheduled backups, see `auto-backup-scripts` (restic, rclone).
- macOS: `tmutil latestbackup`, `tmutil startbackup` (ask first). Linux: `rsync -aHAX --delete --dry-run ~/ /mnt/backup/home/` then remove `--dry-run` (ask first); Timeshift for system snapshots.
- System image for full disaster recovery: `wbadmin start backup -backupTarget:E: -include:C: -allCritical -quiet` (ask first, elevated, Pro editions).
- Encrypt backup drives that leave the house: BitLocker To Go, `manage-bde -on E:` (ask first). The user stores the recovery key.

## Pitfalls
- Restore points are not backups: they do not save documents and are deleted when space runs low.
- A backup drive that stays plugged in can be encrypted by ransomware along with the PC. Unplug after each run or use versioned cloud backup.
- Syncing (OneDrive, Dropbox) copies deletions too. Sync is not a backup without version history.

## Done when
- [ ] A fresh restore point exists before risky changes.
- [ ] Personal files have at least one backup outside the PC, verified by a test restore.
- [ ] The user knows where backups live and how often they run.
