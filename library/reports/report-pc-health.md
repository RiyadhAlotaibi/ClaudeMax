---
id: report-pc-health
title: PC Health Report
category: reports
tags: [windows, powershell, health, disk, battery, report]
summary: Collect read-only Windows health data with PowerShell (disk, battery, updates, errors, Defender) and render a one-page report.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# PC Health Report

**Use when:** the user asks "how healthy is my PC" or wants a before and after report around a cleanup or update.

## Quick start
All commands below only read. Save as `collect.ps1` and run in PowerShell:
```powershell
$os   = Get-CimInstance Win32_OperatingSystem
$cpu  = Get-CimInstance Win32_Processor | Select-Object -First 1
$up   = (Get-Date) - $os.LastBootUpTime
$vols = Get-Volume | Where-Object DriveLetter | Select-Object DriveLetter,
        @{n='SizeGB';e={[math]::Round($_.Size/1GB,1)}}, @{n='FreeGB';e={[math]::Round($_.SizeRemaining/1GB,1)}}
$disks = Get-PhysicalDisk | Select-Object FriendlyName, MediaType, HealthStatus, OperationalStatus
$errs = Get-WinEvent -FilterHashtable @{LogName='System'; Level=1,2; StartTime=(Get-Date).AddDays(-7)} -ErrorAction SilentlyContinue |
        Group-Object ProviderName | Sort-Object Count -Descending | Select-Object -First 5 Name, Count
$def  = Get-MpComputerStatus | Select-Object AntivirusEnabled, RealTimeProtectionEnabled, AntivirusSignatureAge, QuickScanAge
$hot  = Get-HotFix | Sort-Object InstalledOn -Descending | Select-Object -First 1 HotFixID, InstalledOn
[pscustomobject]@{
  Computer = $env:COMPUTERNAME; OS = $os.Caption; Build = $os.BuildNumber; CPU = $cpu.Name
  RamGB = [math]::Round($os.TotalVisibleMemorySize/1MB,1); FreeRamGB = [math]::Round($os.FreePhysicalMemory/1MB,1)
  UptimeDays = [math]::Round($up.TotalDays,1); Volumes = $vols; Disks = $disks
  TopErrors = $errs; Defender = $def; LastUpdate = $hot
} | ConvertTo-Json -Depth 4 | Out-File health.json -Encoding utf8
```
Battery (laptops): `powercfg /batteryreport /output "$env:TEMP\battery.html"` then read design vs full charge capacity.

## Core moves
- Thresholds that turn a row amber or red:
  - Free space under 15% amber, under 10% red.
  - Uptime over 14 days amber (pending updates need a restart).
  - Battery full charge under 80% of design amber, under 60% red.
  - Defender signatures older than 3 days amber, real-time protection off red.
  - Disk HealthStatus not "Healthy" red.
  - Last hotfix older than 45 days amber.
- One page: KPI cards (health score, free space, battery, last update), then a findings table, then recommended actions.
- Health score: start at 100, minus 15 per red and 5 per amber, floor at 0.
- Each recommendation links to the matching pc-care playbook and is marked (ask first) when it changes the system.
- Keep a dated JSON per run so the next report shows before and after.

## Pitfalls
- `Get-PhysicalDisk` and some event logs need an elevated shell. Note "not collected" instead of failing.
- Event log errors are normal in small numbers. Report the top sources, not a scary total.
- Never include serial numbers or user names in a report that leaves the machine.

## Done when
- [ ] health.json collected without changing the system.
- [ ] Each metric shows a green, amber or red status with the threshold used.
- [ ] Recommendations are listed with (ask first) where they change anything.
