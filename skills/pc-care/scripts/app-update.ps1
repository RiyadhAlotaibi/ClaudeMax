# ClaudeMax - the all-in-one skill pack for Claude, by Riyadh Alotaibi
# Copyright (c) 2026 Riyadh Alotaibi (https://github.com/RiyadhAlotaibi)
# Licensed under the MIT License. See LICENSE in the project root.

<#
.SYNOPSIS
  ClaudeMax app updates with winget: list upgradable apps, upgrade with -All or -Id.
.EXAMPLE
  .\app-update.ps1                         # list (read only)
  .\app-update.ps1 -Id Git.Git             # upgrade one app
  .\app-update.ps1 -All                    # upgrade everything (ask the user first)
#>
param([switch]$All, [string[]]$Id, [switch]$Json)
$ErrorActionPreference = 'Stop'
if (-not (Get-Command winget -ErrorAction SilentlyContinue)) { throw 'winget is not installed. Get "App Installer" from the Microsoft Store.' }
[Console]::OutputEncoding = [Text.Encoding]::UTF8
$raw = winget upgrade --include-unknown --accept-source-agreements 2>$null | Out-String
$lines = $raw -split "`r?`n"
$header = ($lines | Select-String -Pattern '^Name\s+Id\s+Version' | Select-Object -First 1)
$apps = @()
if ($header) {
  $h = $header.Line
  $cId = $h.IndexOf('Id'); $cVer = $h.IndexOf('Version'); $cAvail = $h.IndexOf('Available'); $cSrc = $h.IndexOf('Source')
  foreach ($l in $lines[($header.LineNumber + 1)..($lines.Count - 1)]) {
    if ($l.Length -lt $cAvail -or $l -match '^\d+ upgrades? available' -or $l -match '^-+$') { continue }
    $end = if ($cSrc -gt 0 -and $l.Length -gt $cSrc) { $cSrc } else { $l.Length }
    $apps += [ordered]@{ name = $l.Substring(0, $cId).Trim(); id = $l.Substring($cId, $cVer - $cId).Trim()
      current = $l.Substring($cVer, $cAvail - $cVer).Trim(); available = $l.Substring($cAvail, $end - $cAvail).Trim() }
  }
}
$result = [ordered]@{ tool = 'app-update'; time = (Get-Date).ToString('s'); upgradable = $apps.Count; apps = $apps }
$common = @('--silent', '--accept-package-agreements', '--accept-source-agreements', '--disable-interactivity')
if ($All) { winget upgrade --all --include-unknown @common; $result.action = 'upgraded all' }
elseif ($Id) { foreach ($x in $Id) { winget upgrade --id $x --exact @common }; $result.action = "upgraded $($Id -join ', ')" }
if ($Json) { $result | ConvertTo-Json -Depth 4 } else {
  Write-Host "Apps with updates: $($apps.Count)"
  $apps | ForEach-Object { Write-Host (" - {0} ({1}): {2} -> {3}" -f $_.name, $_.id, $_.current, $_.available) }
}
