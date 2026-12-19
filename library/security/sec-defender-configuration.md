---
id: sec-defender-configuration
title: Microsoft Defender Antivirus Configuration
category: security
tags: [defender, windows, asr, antivirus]
summary: Check and configure Microsoft Defender: real-time protection, cloud protection, PUA blocking, ASR rules, tamper protection and scans.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Microsoft Defender Antivirus Configuration

**Use when:** Securing a Windows PC or fleet you manage, or verifying Defender is actually protecting a machine.

## Quick start
```powershell
# Status (read-only)
Get-MpComputerStatus | Select AMServiceEnabled, RealTimeProtectionEnabled, IsTamperProtected, AntivirusSignatureLastUpdated
Get-MpPreference | Select MAPSReporting, PUAProtection, CloudBlockLevel, EnableNetworkProtection
# Configure (ask first, elevated)
Update-MpSignature
Set-MpPreference -PUAProtection Enabled -MAPSReporting Advanced -SubmitSamplesConsent SendSafeSamples
Set-MpPreference -CloudBlockLevel High -CloudExtendedTimeout 50 -EnableNetworkProtection Enabled
Start-MpScan -ScanType QuickScan
```

## Core moves
- Keep tamper protection on (Windows Security app or Intune); it stops malware from switching Defender off.
- Enable ASR rules in Audit first, then Block: e.g. block Office child processes `D4F940AB-401B-4EFC-AADC-AD5F3C50688A`, block credential stealing from LSASS `9E6C4E1F-7D60-472F-BA1A-A39EF669E4B2`.
- Set an ASR rule (ask first): `Add-MpPreference -AttackSurfaceReductionRules_Ids <GUID> -AttackSurfaceReductionRules_Actions AuditMode`.
- Review ASR audit hits in Event Viewer: Applications and Services, Microsoft, Windows, Windows Defender, Operational, event 1122 (audit) and 1121 (block).
- Controlled Folder Access protects Documents and Desktop from ransomware: `Set-MpPreference -EnableControlledFolderAccess Enabled` (ask first), then allow trusted apps.
- Exclusions only for specific paths with a reason; never exclude whole drives, `%TEMP%` or `Downloads`.
- Schedule a weekly full scan off-hours and check `Get-MpThreatDetection` after.
- For fleets use Intune or Defender for Endpoint policies instead of per-machine PowerShell.

## Pitfalls
- Third-party AV installed alongside puts Defender into passive mode; check `AMRunningMode`.
- Signatures older than 3 days mean updates are broken; investigate WSUS or proxy settings.
- Developers adding `C:\` exclusions for build speed; use Dev Drive with performance mode instead.
- Enabling all ASR rules in Block at once breaks line-of-business macros; audit for 2 weeks.

## Done when
- [ ] Real-time, cloud protection and tamper protection report enabled.
- [ ] Signatures updated within 24 hours.
- [ ] Chosen ASR rules are in Block after an audit period.
- [ ] Exclusions list is short and documented.
