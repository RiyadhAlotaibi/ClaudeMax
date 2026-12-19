---
id: auto-backup-scripts
title: Versioned backup scripts with restic and rclone
category: automation
tags: [backup, restic, rclone, 7zip, versioning, scheduled]
summary: Script encrypted, versioned, deduplicated backups with restic, cloud copies with rclone and dated archives with 7-Zip, then verify restores.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Versioned backup scripts with restic and rclone

**Use when:** the user needs real backups with history (restore yesterday's version), encryption, and a schedule. For one-off mirrors and restore points see `pc-restore-backup`.

## Quick start: restic (encrypted, deduplicated snapshots)
```powershell
winget install restic.restic                       # (ask first)
$env:RESTIC_REPOSITORY = 'E:\restic-repo'          # external drive, or rclone:remote:bucket
# The user sets the repository password themselves, for example in a password manager and
# exposes it with RESTIC_PASSWORD_COMMAND; it is never written in the script or chat.
restic init                                        # (ask first) once
restic backup "$env:USERPROFILE\Documents" "$env:USERPROFILE\Pictures" `
  --exclude '*.tmp' --exclude 'node_modules' --tag daily      # (ask first)
restic snapshots
restic forget --keep-daily 7 --keep-weekly 4 --keep-monthly 12 --prune   # (ask first) retention
restic check --read-data-subset=5%                 # verify integrity
restic restore latest --target D:\RestoreTest --include "/C/Users/me/Documents/contract.docx"
```

## rclone (copy to cloud storage)
```bash
rclone config                                   # the user signs in to their cloud in the browser
rclone sync ~/Documents remote:backup/Documents --dry-run
rclone sync ~/Documents remote:backup/Documents --backup-dir remote:backup/old/$(date +%F)   # (ask first)
```
`sync` deletes files on the remote that no longer exist locally; `--backup-dir` keeps those deletions as dated copies.

## Dated archive (simple, portable)
```powershell
$stamp = Get-Date -f yyyy-MM-dd
& "C:\Program Files\7-Zip\7z.exe" a -t7z -mx=7 "E:\Archives\projects-$stamp.7z" "D:\Projects" -xr!node_modules -xr!.git   # (ask first)
& "C:\Program Files\7-Zip\7z.exe" t "E:\Archives\projects-$stamp.7z"     # test the archive
```

## Core moves
- Schedule the backup script daily with `auto-scheduled-tasks` and log results with `auto-action-log`.
- Retention example: 7 daily, 4 weekly, 12 monthly snapshots cover most mistakes at low cost.
- Exclude rebuildable data (`node_modules`, `.venv`, caches, `bin/obj`) to save space and time.
- Test a restore monthly into a separate folder, never over the originals.
- Off-site copy: restic repository on an external drive plus `rclone` copy of the repository to the cloud is a solid 3-2-1 setup.

## Pitfalls
- Losing the restic password means losing the backup; it cannot be recovered. The user must store it safely.
- `rclone sync` with the source and destination swapped deletes local files. Always dry run first.
- Backing up open database files gives corrupt copies. Dump databases first (`pg_dump`, `sqlite3 .backup`).

## Done when
- [ ] Backups run on a schedule and write a log.
- [ ] Retention is configured and pruning works.
- [ ] `restic check` passes and a test restore succeeded.
- [ ] No passwords or keys are stored in the scripts.
