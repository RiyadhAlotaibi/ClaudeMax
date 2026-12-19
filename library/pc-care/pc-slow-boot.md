---
id: pc-slow-boot
title: Slow boot diagnosis
category: pc-care
tags: [windows, boot-time, startup, diagnostics-performance, systemd-analyze, fast-startup]
summary: Measure real boot time from the Windows performance event log, find the drivers, services and apps that delay it, and fix the worst ones.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Slow boot diagnosis

**Use when:** the PC takes over a minute from power on to a usable desktop, or boot got slower recently.

## Quick start (Windows, elevated, read only)
```powershell
$log = 'Microsoft-Windows-Diagnostics-Performance/Operational'
Get-WinEvent -FilterHashtable @{LogName=$log; Id=100} -MaxEvents 10 | ForEach-Object {
  $d = ([xml]$_.ToXml()).Event.EventData.Data
  [pscustomobject]@{
    Date      = $_.TimeCreated
    BootSec   = [math]::Round((($d | Where-Object Name -eq 'BootTime').'#text')/1000,1)
    MainPathS = [math]::Round((($d | Where-Object Name -eq 'MainPathBootTime').'#text')/1000,1)
    PostBootS = [math]::Round((($d | Where-Object Name -eq 'BootPostBootTime').'#text')/1000,1)
  }
}
# Culprits Windows already identified
Get-WinEvent -FilterHashtable @{LogName=$log; Id=101,102,103,106,109} -MaxEvents 30 |
  Select-Object TimeCreated, Id, Message | Format-List
```
Event ids: 101 app, 102 driver, 103 service, 106 background optimization, 109 device delay.

## Core moves
- Targets: SSD systems should reach the desktop in under 30 seconds total `BootTime`. `PostBootS` above 30 seconds means startup apps are the problem.
- Startup apps: see `pc-startup-programs`; Task Manager > Startup apps shows "Startup impact". Disable High impact items the user does not need.
- Services: delayed or failing services from event 103. Set non-essential vendor services to Automatic (Delayed Start): `Set-Service -Name 'VendorSvc' -StartupType AutomaticDelayedStart` (ask first).
- Drivers from event 102 (often old VPN, virtual audio, or RGB drivers): update or remove the related app (`pc-driver-updates`).
- Firmware time: Task Manager > Startup apps shows "Last BIOS time". Over 15 seconds: check BIOS for fast boot, remove boot devices you do not use, update firmware (`pc-bios-firmware`).
- Fast Startup state: `(Get-ItemProperty 'HKLM:\SYSTEM\CurrentControlSet\Control\Session Manager\Power').HiberbootEnabled` (1 on). It speeds cold boots but can hide driver problems; toggle in Control Panel > Power Options (ask first).
- Uptime check (Fast Startup does not reset it): `(Get-CimInstance Win32_OperatingSystem).LastBootUpTime`.
- Linux: `systemd-analyze`, `systemd-analyze blame | head -15`, `systemd-analyze critical-chain`. macOS: review System Settings > General > Login Items.

## Pitfalls
- A HDD boot drive is slow no matter what; recommend an SSD rather than endless tuning.
- Disabling all startup items breaks sync, audio panels and security. Disable by evidence, one or two at a time.
- Event 100 needs at least one full boot after logging is enabled; on new PCs it may be empty.

## Done when
- [ ] Baseline boot time is recorded from event 100.
- [ ] The top three delays are named from events 101 to 109 or startup impact.
- [ ] Approved fixes are applied and the next boot time is compared with the baseline.
