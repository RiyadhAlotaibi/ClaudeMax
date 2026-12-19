---
id: lang-powershell
title: PowerShell
category: languages
tags: [powershell, pwsh, windows, automation, pester, scripting]
summary: Write robust PowerShell 7 and 5.1 scripts with strict mode, object pipelines, ShouldProcess, Pester tests and PSScriptAnalyzer.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# PowerShell

**Use when:** automating Windows (files, services, registry, scheduled tasks, Office, Azure) or writing cross-platform admin scripts with `pwsh`.

## Quick start
```powershell
$PSVersionTable.PSVersion                       # 5.1 = Windows PowerShell, 7.x = pwsh
winget install Microsoft.PowerShell             # (ask first) install PowerShell 7
Install-Module Pester, PSScriptAnalyzer -Scope CurrentUser   # (ask first)
Invoke-ScriptAnalyzer -Path .\Clean-Logs.ps1
Invoke-Pester .\tests -Output Detailed
pwsh -NoProfile -File .\Clean-Logs.ps1 -Path C:\Logs -WhatIf
```

## Snippet
```powershell
#Requires -Version 5.1
[CmdletBinding(SupportsShouldProcess, ConfirmImpact = 'Medium')]
param(
    [Parameter(Mandatory)][ValidateScript({ Test-Path $_ -PathType Container })]
    [string]$Path,
    [ValidateRange(1, 3650)][int]$OlderThanDays = 30
)
Set-StrictMode -Version Latest
$ErrorActionPreference = 'Stop'

$cutoff = (Get-Date).AddDays(-$OlderThanDays)
$old = Get-ChildItem -LiteralPath $Path -Filter *.log -File -Recurse |
    Where-Object LastWriteTime -lt $cutoff

foreach ($file in $old) {
    if ($PSCmdlet.ShouldProcess($file.FullName, 'Remove')) {
        Remove-Item -LiteralPath $file.FullName
    }
}
[pscustomobject]@{ Removed = @($old).Count; FreedMB = [math]::Round(($old | Measure-Object Length -Sum).Sum / 1MB, 1) }
```

## Core moves
- Approved verb-noun names (`Get-Verb`), `[CmdletBinding()]` and typed, validated `param` blocks.
- `Set-StrictMode -Version Latest` and `$ErrorActionPreference = 'Stop'`; wrap risky calls in `try { } catch { }`.
- Any change to the system supports `-WhatIf` and `-Confirm` through `SupportsShouldProcess`; run it with `-WhatIf` first (ask first before the real run).
- Output objects (`[pscustomobject]`), not formatted text; format only at the end with `Format-Table` or `Export-Csv`.
- Splatting for long calls: `$p = @{ Path = $x; Recurse = $true }; Get-ChildItem @p`.
- Use `-LiteralPath` for paths that may contain `[` or `]`.
- Write files as UTF-8 explicitly: `Set-Content -Encoding utf8` (5.1 adds a BOM; pwsh 7 defaults to no BOM).

## Pitfalls
- Native executables do not throw on failure; check `$LASTEXITCODE` (or set `$PSNativeCommandUseErrorActionPreference = $true` in 7.3+).
- In 5.1, `>` writes UTF-16; use `Out-File -Encoding utf8`.
- A single result is not an array; wrap with `@(...)` before using `.Count`.
- Comparison operators are `-eq`, `-lt`, `-like`; `>` is redirection.
- Aliases (`ls`, `%`, `?`) in scripts hurt readability and differ across platforms; spell out cmdlets.
- Execution policy blocks scripts; prefer `-ExecutionPolicy Bypass` for one run over changing the machine policy (ask first).

## Done when
- [ ] `Invoke-ScriptAnalyzer` shows no warnings or errors.
- [ ] Pester tests pass on both 5.1 and 7 if both are targets.
- [ ] `-WhatIf` run prints the planned changes without making them.
- [ ] Script exits non-zero on failure (`exit 1` in `catch`).
