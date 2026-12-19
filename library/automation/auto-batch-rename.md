---
id: auto-batch-rename
title: Batch file renaming with preview and undo
category: automation
tags: [rename, batch, powershell, powerrename, perl-rename, undo]
summary: Rename hundreds of files by pattern, date or counter with a preview first and a CSV undo log, on Windows, macOS and Linux.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Batch file renaming with preview and undo

**Use when:** photos, invoices or exports need consistent names (dates, counters, no spaces) before sharing or archiving.

## Quick start (PowerShell: preview, then apply, with undo log)
```powershell
$dir = 'D:\Photos\Trip'
$plan = Get-ChildItem $dir -File -Filter *.jpg | Sort-Object LastWriteTime | ForEach-Object -Begin { $i = 1 } -Process {
  [pscustomobject]@{
    Old = $_.FullName
    New = Join-Path $_.DirectoryName ('{0:yyyy-MM-dd}_trip_{1:D3}{2}' -f $_.LastWriteTime, $i++, $_.Extension.ToLower())
  }
}
$plan | Select-Object @{n='From';e={Split-Path $_.Old -Leaf}}, @{n='To';e={Split-Path $_.New -Leaf}} | Format-Table

# Collision check, then apply (ask first)
if (($plan.New | Group-Object | Where-Object Count -gt 1) -or ($plan | Where-Object { Test-Path $_.New })) { throw 'Name collision' }
$plan | Export-Csv "$dir\rename-log.csv" -NoTypeInformation -Encoding UTF8
$plan | ForEach-Object { Rename-Item -LiteralPath $_.Old -NewName (Split-Path $_.New -Leaf) }

# Undo
Import-Csv "$dir\rename-log.csv" | ForEach-Object { Rename-Item -LiteralPath $_.New -NewName (Split-Path $_.Old -Leaf) }
```

## Common patterns
```powershell
# Spaces to dashes, lower case
Get-ChildItem -File | Rename-Item -NewName { ($_.Name -replace '\s+', '-').ToLower() } -WhatIf
# Add a prefix
Get-ChildItem *.pdf | Rename-Item -NewName { "INV-2026-$($_.Name)" } -WhatIf
# Remove "Copy of " and " (1)"
Get-ChildItem -File | Rename-Item -NewName { $_.Name -replace '^Copy of ', '' -replace ' \(\d+\)(?=\.)', '' } -WhatIf
```
Remove `-WhatIf` to apply (ask first).

## macOS and Linux
```bash
rename -n 's/ /_/g' *            # Perl rename, -n is dry run (Debian: apt install rename)
rename 's/ /_/g' *               # (ask first)
for f in *.JPG; do mv -n -- "$f" "${f%.JPG}.jpg"; done   # (ask first) -n never overwrites
```

## Core moves
- Use photo capture dates rather than file dates when available: `exiftool '-FileName<CreateDate' -d '%Y-%m-%d_%H%M%S%%-c.%%e' .` (ask first) handles duplicates with `%-c`.
- Zero-pad counters (`D3`) so files sort correctly.
- Keep extensions lower case and unchanged in meaning; never rename `.docx` to `.pdf`.
- GUI alternative: PowerToys PowerRename (right-click > Rename with PowerRename), with live preview and regex.
- Arabic names are fine on modern file systems, but shared links and some zip tools prefer ASCII; transliterate when sharing.

## Pitfalls
- Case-only renames on Windows (`a.jpg` to `A.jpg`) may be ignored; rename through a temp name.
- Renaming files referenced by other files (web assets, project files) breaks links. Search references first (`work-repo-search-replace`).
- Running twice adds the prefix twice. Make patterns idempotent with a check (`-notlike 'INV-*'`).

## Done when
- [ ] The preview table was shown and approved.
- [ ] No collisions or overwrites happened.
- [ ] An undo CSV exists next to the files.
