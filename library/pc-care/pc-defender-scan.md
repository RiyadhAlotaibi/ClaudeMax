---
id: pc-defender-scan
title: Microsoft Defender scans from PowerShell
category: pc-care
tags: [windows, antivirus, defender, malware, powershell, scan]
summary: Check Defender health, update signatures, run quick, full or custom scans and review detected threats from PowerShell.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Microsoft Defender scans from PowerShell

**Use when:** the user asks to "scan my PC", suspects malware, or wants a health check of the built-in antivirus on Windows 10 or 11.

## Quick start
```powershell
# 1. Health check (read only)
Get-MpComputerStatus | Select-Object AMServiceEnabled, AntivirusEnabled, RealTimeProtectionEnabled,
  AntivirusSignatureLastUpdated, QuickScanAge, FullScanAge, IsTamperProtected

# 2. Fresh signatures first (ask first)
Update-MpSignature

# 3. Quick scan, about 2 to 10 minutes (ask first: may quarantine files)
Start-MpScan -ScanType QuickScan

# 4. What did it find?
Get-MpThreatDetection | Sort-Object InitialDetectionTime -Descending |
  Select-Object -First 20 InitialDetectionTime, ThreatID, ActionSuccess, Resources
Get-MpThreat | Select-Object ThreatName, SeverityID, IsActive, DidThreatExecute
```

## Core moves
- Scan types: `QuickScan` (memory, startup, common locations), `FullScan` (every file, 30 min to hours), `CustomScan -ScanPath "D:\Downloads"` for one folder or file.
- Run scans in an elevated PowerShell; non-admin runs fail with `0x80070005`.
- `Start-MpScan -AsJob` keeps the shell free; check it with `Get-Job` and `Receive-Job`.
- Fallback CLI when the module is broken: `& "$env:ProgramFiles\Windows Defender\MpCmdRun.exe" -Scan -ScanType 1` (1 quick, 2 full, 3 custom with `-File <path>`).
- `QuickScanAge` above 7 days or `AntivirusSignatureLastUpdated` older than 2 days means protection is stale: update and rescan.
- SeverityID map: 1 low, 2 moderate, 4 high, 5 severe. Anything 4 or 5 with `DidThreatExecute = True` needs an offline scan next (see `pc-defender-offline-scan`).
- Remove an active threat Defender already identified: `Remove-MpThreat` (ask first). Restore a false positive from quarantine: `& "$env:ProgramFiles\Windows Defender\MpCmdRun.exe" -Restore -Name "<ThreatName>"` (ask first).
- Event log for history: `Get-WinEvent -LogName "Microsoft-Windows-Windows Defender/Operational" -MaxEvents 50 | Where-Object Id -in 1116,1117,1118,1119`.

## Pitfalls
- A third party antivirus puts Defender in passive mode, so `Start-MpScan` returns nothing useful. Check `AMRunningMode`; scan with the installed product instead.
- `IsTamperProtected = False` on a home PC is a red flag: turn Tamper Protection on in Windows Security, never off.
- Never add broad exclusions (`Add-MpPreference -ExclusionPath C:\`) to "fix" a detection. Exclude one exact file only after the user confirms it is safe (ask first).
- Full scans on battery throttle hard. Plug in the laptop before a `FullScan`.

## Done when
- [ ] Real-time protection and Tamper Protection report `True`.
- [ ] Signatures are less than 24 hours old.
- [ ] A quick or full scan finished and `Get-MpThreat` shows no `IsActive = True` items.
- [ ] Any detection was explained to the user with name, severity and the action taken.
