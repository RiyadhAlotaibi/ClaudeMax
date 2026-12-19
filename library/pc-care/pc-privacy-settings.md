---
id: pc-privacy-settings
title: Windows privacy settings review
category: pc-care
tags: [windows, privacy, telemetry, camera, microphone, location, advertising-id]
summary: Review which apps used the camera, microphone and location, and tighten telemetry, ad ID and activity history settings.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Windows privacy settings review

**Use when:** the user worries about tracking, sees the camera light come on unexpectedly, or sets up a new PC.

## Quick start: which apps used the camera or microphone (read only)
```powershell
foreach ($cap in 'webcam','microphone','location') {
  $base = "HKCU:\Software\Microsoft\Windows\CurrentVersion\CapabilityAccessManager\ConsentStore\$cap"
  Get-ChildItem $base -Recurse -ErrorAction SilentlyContinue | ForEach-Object {
    $p = Get-ItemProperty $_.PSPath
    if ($p.LastUsedTimeStart) { [pscustomobject]@{ Capability = $cap; App = $_.PSChildName -replace '#','\'
      LastUsed = [DateTime]::FromFileTime($p.LastUsedTimeStart) } }
  }
} | Sort-Object LastUsed -Descending | Format-Table -AutoSize
```
Any app the user does not recognize here deserves a closer look (`pc-suspicious-file-check`).

## Current privacy state (read only)
```powershell
Get-ItemProperty 'HKCU:\Software\Microsoft\Windows\CurrentVersion\AdvertisingInfo' -Name Enabled -ErrorAction SilentlyContinue
Get-ItemProperty 'HKLM:\SOFTWARE\Policies\Microsoft\Windows\DataCollection' -Name AllowTelemetry -ErrorAction SilentlyContinue
Get-ItemProperty 'HKLM:\SOFTWARE\Policies\Microsoft\Windows\System' -Name PublishUserActivities -ErrorAction SilentlyContinue
```

## Core moves
- Prefer Settings pages so changes are visible and reversible: `start ms-settings:privacy`, `ms-settings:privacy-webcam`, `ms-settings:privacy-microphone`, `ms-settings:privacy-location`, `ms-settings:privacy-general`.
- Recommended for most users: Advertising ID off, tailored experiences off, "Optional diagnostic data" off, activity history off, location on only for apps that need it (maps, weather).
- Script equivalents (ask first for each):
  - Ad ID: `Set-ItemProperty 'HKCU:\Software\Microsoft\Windows\CurrentVersion\AdvertisingInfo' -Name Enabled -Value 0`
  - Telemetry to required only: `New-Item 'HKLM:\SOFTWARE\Policies\Microsoft\Windows\DataCollection' -Force | Out-Null; Set-ItemProperty 'HKLM:\SOFTWARE\Policies\Microsoft\Windows\DataCollection' -Name AllowTelemetry -Value 1 -Type DWord` (0 only works on Enterprise and Education)
  - Activity history: `Set-ItemProperty 'HKLM:\SOFTWARE\Policies\Microsoft\Windows\System' -Name PublishUserActivities -Value 0 -Type DWord`
- Diagnostic data already sent can be deleted from Settings > Privacy and security > Diagnostics and feedback > Delete diagnostic data (the user clicks).
- Browser privacy is separate: third-party cookies, Do Not Track and site permissions live in each browser.
- macOS: System Settings > Privacy and Security lists apps per permission. Reset one: `tccutil reset Camera com.vendor.app` (ask first).

## Pitfalls
- "Privacy tool" downloads that disable updates, Defender or SmartScreen reduce security. Do not use them.
- Blocking telemetry hosts in the `hosts` file breaks Windows Update and Store on some builds.
- Turning off location globally also breaks Find my device and automatic time zone.

## Done when
- [ ] Recent camera, microphone and location use is listed and every app is recognized.
- [ ] Ad ID, telemetry level and activity history match the user's choice.
- [ ] All changes were done through Settings or approved script lines.
