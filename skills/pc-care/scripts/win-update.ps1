# ClaudeMax - the all-in-one skill pack for Claude, by Riyadh Alotaibi
# Copyright (c) 2026 Riyadh Alotaibi (https://github.com/RiyadhAlotaibi)
# Licensed under the MIT License. See LICENSE in the project root.

<#
.SYNOPSIS
  ClaudeMax Windows Update: list pending updates, install them only with -Install.
  Uses the built-in Windows Update Agent COM API, no extra modules.
.EXAMPLE
  .\win-update.ps1               # list (read only)
  .\win-update.ps1 -Install      # download and install (run as administrator)
#>
param([switch]$Install, [switch]$IncludeDrivers, [switch]$Json)
$ErrorActionPreference = 'Stop'
$session = New-Object -ComObject Microsoft.Update.Session
$searcher = $session.CreateUpdateSearcher()
$criteria = "IsInstalled=0 and IsHidden=0" + $(if ($IncludeDrivers) { '' } else { " and Type='Software'" })
Write-Host 'Searching for updates (this can take a minute)...'
$found = $searcher.Search($criteria).Updates
$list = @(for ($i = 0; $i -lt $found.Count; $i++) {
  $u = $found.Item($i)
  [ordered]@{ title = $u.Title; kb = ($u.KBArticleIDs | ForEach-Object { "KB$_" }) -join ','; sizeMB = [math]::Round($u.MaxDownloadSize / 1MB, 1)
    severity = $u.MsrcSeverity; reboot = $u.InstallationBehavior.RebootBehavior -ne 0 }
})
$result = [ordered]@{ tool = 'win-update'; time = (Get-Date).ToString('s'); pending = $list.Count; updates = $list }
if ($Install -and $found.Count -gt 0) {
  $admin = ([Security.Principal.WindowsPrincipal][Security.Principal.WindowsIdentity]::GetCurrent()).IsInRole([Security.Principal.WindowsBuiltInRole]::Administrator)
  if (-not $admin) { throw 'Installing updates needs an administrator PowerShell.' }
  $coll = New-Object -ComObject Microsoft.Update.UpdateColl
  for ($i = 0; $i -lt $found.Count; $i++) { $u = $found.Item($i); if (-not $u.EulaAccepted) { $u.AcceptEula() }; [void]$coll.Add($u) }
  Write-Host "Downloading $($coll.Count) updates..."
  $dl = $session.CreateUpdateDownloader(); $dl.Updates = $coll; [void]$dl.Download()
  Write-Host 'Installing...'
  $inst = $session.CreateUpdateInstaller(); $inst.Updates = $coll; $r = $inst.Install()
  $result.installResult = @('NotStarted', 'InProgress', 'Succeeded', 'SucceededWithErrors', 'Failed', 'Aborted')[$r.ResultCode]
  $result.rebootRequired = $r.RebootRequired
}
if ($Json) { $result | ConvertTo-Json -Depth 5 } else {
  Write-Host "Pending updates: $($result.pending)"
  $list | ForEach-Object { Write-Host (" - {0} {1} ({2} MB)" -f $_.kb, $_.title, $_.sizeMB) }
  if ($result.installResult) { Write-Host "Install: $($result.installResult). Reboot required: $($result.rebootRequired)" }
}
