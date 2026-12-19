---
id: pc-duplicate-files
title: Find duplicate files safely
category: pc-care
tags: [duplicates, hashing, fclones, czkawka, photos, disk-space]
summary: Detect byte-identical duplicate files by size then SHA-256 hash, review them, and quarantine copies instead of deleting blindly.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Find duplicate files safely

**Use when:** photo libraries, Downloads or backup drives hold the same files many times over.

## Quick start (PowerShell, no install)
```powershell
$root = "$env:USERPROFILE\Pictures"
Get-ChildItem $root -Recurse -File -ErrorAction SilentlyContinue |
  Where-Object Length -gt 100KB |
  Group-Object Length | Where-Object Count -gt 1 |              # same size first: cheap
  ForEach-Object { $_.Group | Get-FileHash -Algorithm SHA256 } |
  Group-Object Hash | Where-Object Count -gt 1 |                # then same hash: certain
  ForEach-Object { [pscustomobject]@{ Copies = $_.Count; Files = ($_.Group.Path -join "`n") } } |
  Export-Csv "$env:USERPROFILE\Desktop\duplicates.csv" -NoTypeInformation -Encoding UTF8
```

## Core moves
- Faster tools for large trees: `fclones group D:\Photos > dupes.txt` then `fclones move D:\DupeQuarantine < dupes.txt` (ask first). Install with `winget install pkolaczk.fclones` or `cargo install fclones` (ask first).
- GUI option with similar-image detection: Czkawka (`winget install qarmin.czkawka.gui`, ask first).
- Linux and macOS: `jdupes -r ~/Pictures` to list, `rmlint ~/Pictures` writes a reviewable `rmlint.sh`.
- Keep rule: keep the copy in the most organized path (for example inside a dated album), quarantine the rest.
- Quarantine, not delete: move copies to `D:\DupeQuarantine` preserving relative paths, wait a week, then delete with the user's approval.
- Near-duplicates (resized or re-encoded photos) are not byte-identical. Use perceptual hashing tools (Czkawka "Similar Images") and review visually.
- Hardlinks save space without losing paths on the same NTFS volume: `fclones link` (ask first), but editing one edits all.

## Pitfalls
- Comparing by name or date is wrong: `IMG_0001.jpg` from two phones are different photos.
- Never dedupe inside program folders, `node_modules`, `.git`, or app data. Duplicates there are intentional.
- Cloud sync folders (OneDrive, Google Drive) re-download "missing" copies from another device. Dedupe in the cloud UI or on one device only.
- Hashing a multi-terabyte drive takes hours. Filter by minimum size first.

## Done when
- [ ] A CSV or text report lists duplicate groups with paths.
- [ ] The user approved the keep rule.
- [ ] Copies were moved to a quarantine folder, and space saved was reported.
- [ ] Final deletion happened only after explicit confirmation.
