# ClaudeMax - the all-in-one skill pack for Claude, by Riyadh Alotaibi
# Copyright (c) 2026 Riyadh Alotaibi (https://github.com/RiyadhAlotaibi)
# Licensed under the MIT License. See LICENSE in the project root.

<#
.SYNOPSIS
  ClaudeMax PC health check (read only): system, disks, memory, security, updates, startup.
  Feed -Json output to the reports skill for a clean HTML/PDF report.
#>
param([switch]$Json)
$ErrorActionPreference = 'SilentlyContinue'
function Get-AvState($ps) {
  # productState is 0xTTSSDD: SS 0x10/0x11 = on, 0x00/0x01 = off; DD 0x00 = signatures up to date
  $ss = ($ps -shr 8) -band 0xFF
  $state = if ($ss -in 0x10, 0x11) { 'on' } elseif ($ss -in 0x00, 0x01) { 'off' } else { 'unknown' }
  [ordered]@{ state = $state; upToDate = (($ps -band 0xFF) -eq 0) }
}
$os = Get-CimInstance Win32_OperatingSystem
$cs = Get-CimInstance Win32_ComputerSystem
$cpu = Get-CimInstance Win32_Processor | Select-Object -First 1
$disks = @(Get-CimInstance Win32_LogicalDisk -Filter 'DriveType=3' | ForEach-Object {
  [ordered]@{ drive = $_.DeviceID; sizeGB = [math]::Round($_.Size / 1GB, 1); freeGB = [math]::Round($_.FreeSpace / 1GB, 1)
    freePct = [math]::Round(100 * $_.FreeSpace / [math]::Max($_.Size, 1)) } })
$physical = @(Get-PhysicalDisk | ForEach-Object { [ordered]@{ name = $_.FriendlyName; media = "$($_.MediaType)"; health = "$($_.HealthStatus)" } })
$mp = Get-MpComputerStatus
$fw = @(Get-NetFirewallProfile | ForEach-Object { [ordered]@{ profile = $_.Name; enabled = $_.Enabled } })
$startup = @(Get-CimInstance Win32_StartupCommand | Select-Object -First 40 | ForEach-Object { [ordered]@{ name = $_.Name; command = $_.Command; location = $_.Location } })
$pendingReboot = (Test-Path 'HKLM:\SOFTWARE\Microsoft\Windows\CurrentVersion\Component Based Servicing\RebootPending') -or
  (Test-Path 'HKLM:\SOFTWARE\Microsoft\Windows\CurrentVersion\WindowsUpdate\Auto Update\RebootRequired')
$memFreePct = [math]::Round(100 * $os.FreePhysicalMemory / [math]::Max($os.TotalVisibleMemorySize, 1))
$issues = @()
$disks | Where-Object { $_.freePct -lt 15 } | ForEach-Object { $issues += "Drive $($_.drive) has only $($_.freePct)% free" }
$physical | Where-Object { $_.health -ne 'Healthy' -and $_.health } | ForEach-Object { $issues += "Disk $($_.name) health: $($_.health)" }
$avProducts = @(Get-CimInstance -Namespace root/SecurityCenter2 -ClassName AntiVirusProduct | ForEach-Object {
  $st = Get-AvState $_.productState
  [ordered]@{ name = $_.displayName; state = $st.state; upToDate = $st.upToDate } })
$defenderActive = $mp -and $mp.AntivirusEnabled -and $mp.AMRunningMode -ne 'Passive Mode' -and $mp.AntivirusSignatureAge -lt 65535
$otherAv = @($avProducts | Where-Object { $_.name -notmatch 'Defender' -and $_.state -ne 'off' })
if (-not $defenderActive -and -not $otherAv) { $issues += 'No active antivirus found' }
$otherAv | Where-Object { $_.state -eq 'unknown' } | ForEach-Object { $issues += "$($_.name) did not report a clear on/off state, open it and confirm protection is on" }
elseif ($defenderActive -and -not $mp.RealTimeProtectionEnabled) { $issues += 'Defender real-time protection is off' }
elseif ($defenderActive -and $mp.AntivirusSignatureAge -gt 3) { $issues += "Defender signatures are $($mp.AntivirusSignatureAge) days old" }
$otherAv | Where-Object { $_.state -eq 'on' -and -not $_.upToDate } | ForEach-Object { $issues += "$($_.name) is not up to date" }
$fw | Where-Object { -not $_.enabled } | ForEach-Object { $issues += "Firewall profile $($_.profile) is off" }
if ($pendingReboot) { $issues += 'A restart is pending to finish updates' }
$uptimeDays = [math]::Round(((Get-Date) - $os.LastBootUpTime).TotalDays, 1)
if ($uptimeDays -gt 14) { $issues += "No restart for $uptimeDays days" }
if ($startup.Count -gt 15) { $issues += "$($startup.Count) startup programs slow down boot" }
$result = [ordered]@{
  tool = 'pc-health'; time = (Get-Date).ToString('s'); computer = $env:COMPUTERNAME
  os = "$($os.Caption) $($os.Version)"; cpu = $cpu.Name.Trim(); ramGB = [math]::Round($cs.TotalPhysicalMemory / 1GB, 1); ramFreePct = $memFreePct
  uptimeDays = $uptimeDays; disks = $disks; physicalDisks = $physical
  defender = [ordered]@{ active = [bool]$defenderActive; realTime = $mp.RealTimeProtectionEnabled; signaturesAgeDays = $mp.AntivirusSignatureAge; lastQuickScan = "$($mp.QuickScanEndTime)" }
  antivirus = $avProducts
  firewall = $fw; pendingReboot = $pendingReboot; startupCount = $startup.Count; startup = $startup
  score = [math]::Max(0, 100 - 12 * $issues.Count); issues = $issues
}
if ($Json) { $result | ConvertTo-Json -Depth 5 } else {
  Write-Host "$($result.computer): $($result.os), $($result.cpu), $($result.ramGB) GB RAM, up $uptimeDays days"
  $disks | ForEach-Object { Write-Host (" {0} {1} GB free of {2} GB ({3}%)" -f $_.drive, $_.freeGB, $_.sizeGB, $_.freePct) }
  Write-Host ("Antivirus: " + (($avProducts | ForEach-Object { if ($_.name -match 'Defender') { "$($_.name) ($(if ($defenderActive) { 'on' } else { 'not running' }))" } else { "$($_.name) ($($_.state))" } }) -join ', '))
  Write-Host "Health score: $($result.score)/100"
  if ($issues) { $issues | ForEach-Object { Write-Host " ! $_" } } else { Write-Host ' No issues found.' }
}
