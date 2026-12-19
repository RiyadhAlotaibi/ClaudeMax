---
id: pc-defender-offline-scan
title: Defender offline scan for stubborn malware
category: pc-care
tags: [windows, defender, offline-scan, rootkit, malware-removal]
summary: Run Microsoft Defender Offline to remove rootkits and malware that hide while Windows is running, then confirm the results.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Defender offline scan for stubborn malware

**Use when:** a threat keeps coming back after normal scans, Defender reports `DidThreatExecute = True` for a severe threat, or symptoms (browser hijack, disabled security tools) persist with clean quick scans.

## Quick start
```powershell
# Save work first: this reboots the PC immediately into a scan of about 15 minutes.
Update-MpSignature            # (ask first)
Start-MpWDOScan               # (ask first) reboots now
```
After the reboot and scan, Windows restarts normally. Read the results:
```powershell
Get-MpThreatDetection | Sort-Object InitialDetectionTime -Descending | Select-Object -First 10
Get-WinEvent -LogName "Microsoft-Windows-Windows Defender/Operational" -MaxEvents 30 |
  Where-Object Id -in 1116,1117,2050 | Format-List TimeCreated, Id, Message
```

## Core moves
- Tell the user before starting: unsaved work is lost, the screen shows a command-line style scanner, and BitLocker may ask for the recovery key on some PCs. Confirm they have the key (`manage-bde -protectors -get C:` shows the ID, the user retrieves the key from their Microsoft account).
- GUI route the user can click: Windows Security > Virus and threat protection > Scan options > Microsoft Defender Offline scan > Scan now.
- Run it on AC power; a laptop that sleeps mid-scan restarts the scan.
- If Windows cannot boot or Defender is disabled by malware, use a second clean PC to make bootable media with the Microsoft Defender Offline tool or the Windows Media Creation Tool, then scan from USB.
- After cleanup, run `sfc /scannow` (see `pc-system-file-repair`) because some malware replaces system files.
- Change passwords for important accounts from a clean device after any confirmed infection. The user does this themselves.

## Pitfalls
- Running it without saving work: the reboot is instant, there is no countdown.
- Expecting a report on screen after reboot: the results live in Protection history and the event log, not a popup.
- Repeating offline scans when the threat is a browser extension or a scheduled task. Check `pc-browser-cleanup` and `pc-scheduled-tasks-audit` for persistence first.
- Ignoring a "threat found but not removed" result. Escalate: back up personal files, then consider a Windows reset (ask first).

## Done when
- [ ] The offline scan completed and the PC is back in Windows.
- [ ] Event 1117 (action taken) or no new 1116 detection appears after the scan time.
- [ ] A follow-up quick scan is clean.
- [ ] The user knows which threat was removed and what to change next.
