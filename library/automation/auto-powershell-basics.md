---
id: auto-powershell-basics
title: PowerShell automation basics
category: automation
tags: [powershell, scripting, windows, whatif, error-handling, transcript]
summary: Write safe PowerShell automation with parameters, strict errors, WhatIf dry runs, transcripts and clean paths that work in 5.1 and 7.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# PowerShell automation basics

**Use when:** automating any Windows task: files, apps, settings, reports.

## Quick start: script template
```powershell
#Requires -Version 5.1
[CmdletBinding(SupportsShouldProcess)]
param(
  [Parameter(Mandatory)][string]$Source,
  [string]$Destination = (Join-Path $env:USERPROFILE 'Archive'),
  [int]$OlderThanDays = 30
)
Set-StrictMode -Version Latest
$ErrorActionPreference = 'Stop'
$log = Join-Path $env:LOCALAPPDATA "ClaudeMax\logs\archive-$(Get-Date -f yyyyMMdd-HHmmss).log"
New-Item (Split-Path $log) -ItemType Directory -Force | Out-Null
Start-Transcript -Path $log | Out-Null
try {
  if (-not (Test-Path $Source)) { throw "Source not found: $Source" }
  New-Item $Destination -ItemType Directory -Force | Out-Null
  Get-ChildItem $Source -File | Where-Object LastWriteTime -lt (Get-Date).AddDays(-$OlderThanDays) |
    ForEach-Object {
      if ($PSCmdlet.ShouldProcess($_.FullName, "Move to $Destination")) { Move-Item $_.FullName $Destination }
    }
} catch {
  Write-Error "Failed: $($_.Exception.Message)"; exit 1
} finally { Stop-Transcript | Out-Null }
```
Run: `.\archive.ps1 -Source D:\Downloads -WhatIf` first, then without `-WhatIf` (ask first).

## Core moves
- Execution policy for the user only: `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned` (ask first). Never set `Unrestricted` or `Bypass` machine-wide.
- Run one script without changing policy: `powershell -NoProfile -ExecutionPolicy Bypass -File .\script.ps1` (the user approves running it).
- Know which shell: `$PSVersionTable.PSVersion` (5.1 is Windows PowerShell, 7.x is `pwsh`). `-Parallel` in `ForEach-Object` exists only in 7.
- Paths: `Join-Path`, `Split-Path`, `Resolve-Path`; quote paths with spaces; use `-LiteralPath` for names with `[` or `]`.
- Splatting keeps long calls readable: `$p = @{ Path = $f; Destination = $d; Force = $true }; Copy-Item @p`.
- Output objects, not text: `[pscustomobject]@{ Name = $n; SizeMB = $s }`, then `Export-Csv -NoTypeInformation -Encoding UTF8`.
- Elevation check: `([Security.Principal.WindowsPrincipal][Security.Principal.WindowsIdentity]::GetCurrent()).IsInRole('Administrators')`.
- Native exit codes: check `$LASTEXITCODE` after `robocopy`, `git` or `winget`; `$ErrorActionPreference` does not catch them in 5.1.

## Pitfalls
- `Remove-Item -Recurse` with an empty variable path (`"$Base\"` where `$Base` is empty) targets the drive root. Validate with `[ValidateNotNullOrEmpty()]` and `Test-Path` before deletes.
- Saving scripts as UTF-8 without BOM breaks Arabic text in Windows PowerShell 5.1. Save as UTF-8 with BOM or use `pwsh`.
- Aliases (`ls`, `rm`, `%`) in shared scripts hurt readability. Use full cmdlet names.

## Done when
- [ ] The script has parameters, strict mode and `Stop` error handling.
- [ ] `-WhatIf` shows the plan before any real change.
- [ ] A transcript or log file records each run.
- [ ] Exit code is non-zero on failure.
