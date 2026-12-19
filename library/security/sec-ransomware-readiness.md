---
id: sec-ransomware-readiness
title: Ransomware Readiness: 3-2-1 Backups and Canary Files
category: security
tags: [ransomware, backups, canary, resilience]
summary: Prepare for ransomware with immutable 3-2-1-1-0 backups, tested restores, canary files that alert on encryption, and a response plan.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Ransomware Readiness: 3-2-1 Backups and Canary Files

**Use when:** Protecting a business, store or home office whose files and servers would be held hostage by encryption malware.

## Quick start
```powershell
# Canary file watcher on a file share you own: alert when a decoy changes
$w = New-Object IO.FileSystemWatcher 'D:\Shares\Finance', '_0000_canary_do_not_open.xlsx'
$w.NotifyFilter = 'LastWrite, FileName'; $w.EnableRaisingEvents = $true
Register-ObjectEvent $w Changed -Action {
  Write-EventLog -LogName Application -Source 'Canary' -EventId 9001 -EntryType Warning -Message "Canary touched: $($Event.SourceEventArgs.FullPath)"
}
# One-time (ask first): New-EventLog -LogName Application -Source 'Canary'
```

## Core moves
- 3-2-1-1-0: 3 copies, 2 media, 1 offsite, 1 immutable or offline, 0 errors in restore tests.
- Immutable storage: S3 Object Lock in compliance mode, Backblaze B2 Object Lock, Azure immutable blobs, or rotated offline USB drives.
- Backup credentials are separate from domain credentials; the backup server is not domain-joined and has MFA.
- Place canary files with tempting names (`passwords.xlsx`, `_0000_`) at the top of shares so encryption hits them first; alert on any write.
- Free canary tokens (canarytokens.org) for documents and AWS keys you plant in your own environment.
- Reduce blast radius: Controlled Folder Access, least-privilege share permissions, no admin rights for users, MFA on remote access.
- Patch internet-facing systems first: VPNs, RDP gateways, firewalls are the main entry points.
- Write the decision plan in advance: who decides, legal counsel, law enforcement contact, cyber insurer.

## Pitfalls
- Backups on a mapped drive or same NAS credentials get encrypted with the data.
- Never testing a full restore; measure real recovery time (RTO) at least quarterly.
- Backing up only files, not the configuration needed to rebuild servers.
- Assuming cloud sync (OneDrive, Dropbox) is a backup; it syncs encrypted files too, so rely on version history with retention.

## Done when
- [ ] An immutable or offline copy exists and is less than 24 hours old.
- [ ] A full restore test succeeded this quarter with measured RTO.
- [ ] Canary files alert within minutes when modified.
- [ ] A written ransomware decision plan exists.
