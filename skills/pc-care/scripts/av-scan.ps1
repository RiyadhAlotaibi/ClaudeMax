# ClaudeMax - the all-in-one skill pack for Claude, by Riyadh Alotaibi
# Copyright (c) 2026 Riyadh Alotaibi (https://github.com/RiyadhAlotaibi)
# Licensed under the MIT License. See LICENSE in the project root.

<#
.SYNOPSIS
  ClaudeMax antivirus: Microsoft Defender status, signature update and scan.
.EXAMPLE
  .\av-scan.ps1                      # status and recent threats only (read only)
  .\av-scan.ps1 -Scan Quick          # update signatures, then quick scan
  .\av-scan.ps1 -Scan Custom -Path D:\Downloads
  .\av-scan.ps1 -Scan Full -Json
#>
param(
  [ValidateSet('None', 'Quick', 'Full', 'Custom')] [string]$Scan = 'None',
  [string]$Path,
  [switch]$Json
)
$ErrorActionPreference = 'Stop'
function Get-AvState($ps) {
  # productState is 0xTTSSDD: SS 0x10/0x11 = on, 0x00/0x01 = off; DD 0x00 = signatures up to date
  $ss = ($ps -shr 8) -band 0xFF
  $state = if ($ss -in 0x10, 0x11) { 'on' } elseif ($ss -in 0x00, 0x01) { 'off' } else { 'unknown' }
  [ordered]@{ state = $state; upToDate = (($ps -band 0xFF) -eq 0) }
}
$result = [ordered]@{ tool = 'av-scan'; time = (Get-Date).ToString('s'); scan = $Scan }
try {
  $s = Get-MpComputerStatus
} catch {
  $av = Get-CimInstance -Namespace root/SecurityCenter2 -ClassName AntiVirusProduct -ErrorAction SilentlyContinue
  $result.error = 'Microsoft Defender is not available. Installed antivirus: ' + (($av | ForEach-Object displayName) -join ', ')
  if ($Json) { $result | ConvertTo-Json -Depth 5 } else { Write-Host $result.error }
  exit 1
}
$avProducts = @(Get-CimInstance -Namespace root/SecurityCenter2 -ClassName AntiVirusProduct -ErrorAction SilentlyContinue | ForEach-Object {
  [ordered]@{ name = $_.displayName; state = (Get-AvState $_.productState).state } })
$result.antivirus = $avProducts
if (-not $s.AntivirusEnabled -or $s.AMRunningMode -eq 'Passive Mode' -or $s.AntivirusSignatureAge -ge 65535) {
  $other = ($avProducts | Where-Object { $_.name -notmatch 'Defender' } | ForEach-Object { "$($_.name) ($($_.state))" }) -join ', '
  $result.note = "Microsoft Defender is not the active antivirus$(if ($other) { ". Active: $other. Scan with that product, or use scan-files.ps1 -NoDefender for hash checks" })."
  if ($Scan -ne 'None') { $Scan = 'None'; $result.scan = 'skipped' }
}
$result.defender = [ordered]@{
  realTime = $s.RealTimeProtectionEnabled; antivirus = $s.AntivirusEnabled; tamper = $s.IsTamperProtected
  signatures = $s.AntivirusSignatureVersion; signaturesAgeDays = $s.AntivirusSignatureAge
  lastQuickScan = "$($s.QuickScanEndTime)"; lastFullScan = "$($s.FullScanEndTime)"
}
if ($Scan -ne 'None') {
  Write-Host 'Updating signatures...'
  try { Update-MpSignature -ErrorAction Stop } catch { Write-Host "Signature update skipped: $($_.Exception.Message)" }
  $started = Get-Date
  switch ($Scan) {
    'Quick'  { Start-MpScan -ScanType QuickScan }
    'Full'   { Start-MpScan -ScanType FullScan }
    'Custom' { if (-not $Path) { throw 'Use -Path with -Scan Custom' }; Start-MpScan -ScanType CustomScan -ScanPath $Path }
  }
  $result.durationSec = [int]((Get-Date) - $started).TotalSeconds
}
$detections = @(Get-MpThreatDetection -ErrorAction SilentlyContinue | Sort-Object InitialDetectionTime -Descending | Select-Object -First 20)
$names = @{}
Get-MpThreat -ErrorAction SilentlyContinue | ForEach-Object { $names[[string]$_.ThreatID] = $_.ThreatName }
$result.threats = @($detections | ForEach-Object {
  [ordered]@{ name = $names[[string]$_.ThreatID]; detected = "$($_.InitialDetectionTime)"; resources = @($_.Resources); action = "$($_.ActionSuccess)" }
})
$result.verdict = if ($result.threats.Count -eq 0) { 'clean' } else { 'threats-found' }
if ($Json) { $result | ConvertTo-Json -Depth 6 } else {
  if ($result.note) { Write-Host $result.note } else { Write-Host "Defender real-time: $($result.defender.realTime)  signatures: $($result.defender.signatures) ($($result.defender.signaturesAgeDays) days old)" }
  Write-Host "Threats in history: $($result.threats.Count)  verdict: $($result.verdict)"
  $result.threats | ForEach-Object { Write-Host " - $($_.name) at $($_.detected): $($_.resources -join '; ')" }
}
