---
id: pc-activation-status
title: Windows activation and licensing status check
category: pc-care
tags: [windows, activation, license, slmgr, office, edition]
summary: Check Windows edition, activation state, license channel and Office licensing, and fix activation through official paths only.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Windows activation and licensing status check

**Use when:** the desktop shows "Activate Windows", after a hardware change, or when buying or selling a used PC.

## Quick start (read only)
```powershell
Get-ComputerInfo -Property WindowsProductName, WindowsEditionId, OsVersion, OsBuildNumber
Get-CimInstance SoftwareLicensingProduct -Filter "PartialProductKey IS NOT NULL AND ApplicationID='55c92734-d682-4d71-983e-d6ec3f16059f'" |
  Select-Object Name, Description, LicenseStatus, PartialProductKey
cscript //nologo C:\Windows\System32\slmgr.vbs /xpr      # "permanently activated" or expiry date
cscript //nologo C:\Windows\System32\slmgr.vbs /dli      # license channel: RETAIL, OEM_DM, VOLUME_KMSCLIENT
```
`LicenseStatus`: 0 unlicensed, 1 licensed, 2 out-of-box grace, 3 out-of-tolerance grace, 5 notification (needs activation).

## Core moves
- Digital license tied to hardware: Settings > System > Activation shows "Windows is activated with a digital license linked to your Microsoft account". Linking the account helps reactivation after a motherboard change.
- Firmware key present (OEM laptops): `[bool](Get-CimInstance SoftwareLicensingService).OA3xOriginalProductKey` returns True. Do not print the key into chat; Windows reads it automatically.
- After a hardware change: Settings > Activation > Troubleshoot > "I changed hardware on this device recently". The user signs in themselves.
- Edition mismatch (Home key on Pro install) is the most common cause of error `0xC004F050`. Reinstall the matching edition or buy the right license.
- `VOLUME_KMSCLIENT` on a home PC that is not company-managed usually means an unofficial activator was used. Those tools often bundle malware. Recommend a Defender full scan (`pc-defender-scan`) and a genuine license.
- Office: `cscript "C:\Program Files\Microsoft Office\Office16\OSPP.VBS" /dstatus` for volume and retail installs; Microsoft 365 shows status in any Office app > Account.
- Entering a purchased key is something the user types themselves in Settings > Activation > Change product key; do not type keys on their behalf.

## Pitfalls
- Never use KMS emulators, "activators" or cracked keys. They are illegal and a common malware vector.
- `slmgr /upk` and `/cpky` remove the installed key. Do not run them during a check.
- Evaluation and Insider builds show watermarks that activation cannot remove.

## Done when
- [ ] Edition, build, license channel and status are reported.
- [ ] If unactivated, the cause (edition mismatch, hardware change, no license) is named.
- [ ] The fix path uses only Microsoft's activation troubleshooter or a genuine license the user enters.
