---
id: sec-windows-hardening
title: Windows Hardening Baseline
category: security
tags: [windows, hardening, powershell, baseline]
summary: Apply a Windows 10/11 and Server security baseline with PowerShell: firewall, SMBv1 off, BitLocker, LAPS, ASR and audit policy.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Windows Hardening Baseline

**Use when:** Hardening a workstation or server you administer, or checking a PC against a baseline before handing it to a user.

## Quick start
```powershell
# Read-only checks first
Get-NetFirewallProfile | Select Name, Enabled
Get-WindowsOptionalFeature -Online -FeatureName SMB1Protocol | Select State
Get-BitLockerVolume | Select MountPoint, ProtectionStatus
Get-MpComputerStatus | Select RealTimeProtectionEnabled, AntivirusSignatureAge
# Changes (ask first, run elevated)
Set-NetFirewallProfile -Profile Domain,Public,Private -Enabled True
Disable-WindowsOptionalFeature -Online -FeatureName SMB1Protocol -NoRestart
Enable-BitLocker -MountPoint "C:" -EncryptionMethod XtsAes256 -RecoveryPasswordProtector
```

## Core moves
- Start from Microsoft Security Compliance Toolkit baselines; apply with LGPO.exe or Intune security baselines, and compare with Policy Analyzer.
- Users run as standard users; admin rights only through a separate account or Intune Endpoint Privilege Management.
- Windows LAPS (built in since April 2023 updates) for unique local admin passwords: `Get-LapsADPassword` / Intune policy.
- Enable Defender ASR rules (sec-defender-configuration) and Controlled Folder Access on high-risk machines.
- Turn on Credential Guard and LSA protection (`RunAsPPL=1`) on supported hardware (ask first).
- Audit policy: `auditpol /set /subcategory:"Logon" /success:enable /failure:enable` (ask first); enable PowerShell script block logging.
- Disable legacy protocols: SMBv1, LLMNR (GPO 'Turn off multicast name resolution'), NetBIOS over TCP/IP, NTLMv1.
- Patch monthly within 14 days (sec-backups-restore-testing pairs with this for rollback).

## Pitfalls
- Enabling BitLocker without escrowing the recovery key to AD/Entra ID; save it before encrypting.
- Applying a full baseline to all PCs at once; pilot on 5 percent first.
- Disabling Windows Update services to 'save resources' leaves the box unpatched.
- Firewall rules that allow inbound RDP from anywhere; restrict to VPN or use Bastion.

## Done when
- [ ] Firewall is on for all profiles; SMBv1 is removed.
- [ ] BitLocker protects the OS drive with recovery key escrowed.
- [ ] Local admin passwords are unique via LAPS.
- [ ] Policy Analyzer shows no deviations from the chosen baseline except documented ones.
