# ClaudeMax - the all-in-one skill pack for Claude, by Riyadh Alotaibi
# Copyright (c) 2026 Riyadh Alotaibi (https://github.com/RiyadhAlotaibi)
# Licensed under the MIT License. See LICENSE in the project root.

<#
.SYNOPSIS
  ClaudeMax storage cleaner. Measures junk first (dry run); deletes only with -Apply.
.EXAMPLE
  .\storage-clean.ps1                                   # report only
  .\storage-clean.ps1 -Apply -Targets UserTemp,RecycleBin,BrowserCache
  .\storage-clean.ps1 -Apply -Targets All               # everything below (ask the user first)
#>
param(
  [string[]]$Targets = @('All'),
  [switch]$Apply,
  [switch]$Json
)
$ErrorActionPreference = 'SilentlyContinue'
$la = $env:LOCALAPPDATA
$catalog = [ordered]@{
  UserTemp        = @($env:TEMP)
  WindowsTemp     = @("$env:WINDIR\Temp")
  RecycleBin      = @('RECYCLE')
  BrowserCache    = @("$la\Google\Chrome\User Data\*\Cache", "$la\Google\Chrome\User Data\*\Code Cache",
                      "$la\Microsoft\Edge\User Data\*\Cache", "$la\Microsoft\Edge\User Data\*\Code Cache",
                      "$la\BraveSoftware\Brave-Browser\User Data\*\Cache", "$la\BraveSoftware\Brave-Browser\User Data\*\Code Cache",
                      "$la\Mozilla\Firefox\Profiles\*\cache2")
  ThumbnailCache  = @("$la\Microsoft\Windows\Explorer\thumbcache_*.db")
  UpdateDownloads = @("$env:WINDIR\SoftwareDistribution\Download")
  CrashDumps      = @("$la\CrashDumps", "$env:WINDIR\Minidump", "$la\Microsoft\Windows\WER\ReportArchive")
  DevCaches       = @("$la\npm-cache\_cacache", "$la\pip\Cache", "$la\Yarn\Cache", "$env:USERPROFILE\.nuget\packages\.tools")
}
$Targets = @($Targets | ForEach-Object { $_ -split ',' } | ForEach-Object { $_.Trim() } | Where-Object { $_ })
$chosen = if ($Targets -contains 'All') { $catalog.Keys } else { $Targets }

function Measure-Paths($paths) {
  $bytes = 0; $files = 0
  foreach ($p in $paths) {
    if ($p -eq 'RECYCLE') {
      $shell = New-Object -ComObject Shell.Application
      $shell.Namespace(10).Items() | ForEach-Object { $bytes += $_.Size; $files++ }
      continue
    }
    Get-ChildItem -Path $p -Recurse -Force -File -ErrorAction SilentlyContinue | ForEach-Object { $bytes += $_.Length; $files++ }
  }
  [pscustomobject]@{ bytes = $bytes; files = $files }
}

$rows = @(); $total = 0; $freed = 0
foreach ($t in $chosen) {
  if (-not $catalog.Contains($t)) { Write-Host "Unknown target $t"; continue }
  $m = Measure-Paths $catalog[$t]
  $total += $m.bytes
  $row = [ordered]@{ target = $t; sizeMB = [math]::Round($m.bytes / 1MB, 1); files = $m.files; cleaned = $false }
  if ($Apply -and $m.bytes -gt 0) {
    foreach ($p in $catalog[$t]) {
      if ($p -eq 'RECYCLE') { Clear-RecycleBin -Force -ErrorAction SilentlyContinue; continue }
      Get-ChildItem -Path $p -Force -ErrorAction SilentlyContinue | Remove-Item -Recurse -Force -ErrorAction SilentlyContinue
    }
    $after = Measure-Paths $catalog[$t]
    $freed += ($m.bytes - $after.bytes)
    $row.cleaned = $true; $row.freedMB = [math]::Round(($m.bytes - $after.bytes) / 1MB, 1)
  }
  $rows += $row
}
$drive = Get-PSDrive -Name ($env:SystemDrive.TrimEnd(':'))
$result = [ordered]@{ tool = 'storage-clean'; time = (Get-Date).ToString('s'); mode = $(if ($Apply) { 'apply' } else { 'dry-run' })
  reclaimableMB = [math]::Round($total / 1MB, 1); freedMB = [math]::Round($freed / 1MB, 1)
  systemDriveFreeGB = [math]::Round($drive.Free / 1GB, 1); targets = $rows }
if ($Json) { $result | ConvertTo-Json -Depth 4 } else {
  $rows | ForEach-Object { Write-Host ("{0,-16} {1,10} MB  {2,7} files {3}" -f $_.target, $_.sizeMB, $_.files, $(if ($_.cleaned) { "cleaned, freed $($_.freedMB) MB" } else { '' })) }
  Write-Host "Reclaimable: $($result.reclaimableMB) MB. Mode: $($result.mode). Free on $($env:SystemDrive) now: $($result.systemDriveFreeGB) GB"
  if (-not $Apply) { Write-Host 'Nothing was deleted. Run again with -Apply -Targets <names> after the user agrees.' }
}
