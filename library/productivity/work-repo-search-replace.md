---
id: work-repo-search-replace
title: Safe search and replace across a repo
category: productivity
tags: [search-replace, ripgrep, sed, powershell, regex, git]
summary: Replace text across many files with a preview, file-type filters and git as the safety net, on Windows, macOS and Linux.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Safe search and replace across a repo

**Use when:** a URL, brand name, version string, email or config key must change everywhere, and the change is textual rather than structural.

## Quick start
```bash
git status --short                                   # start clean so the diff is only this change
rg -l "old-domain\.com" -g '!node_modules' -g '!*.lock' -g '!dist'     # which files
rg -n "old-domain\.com" --stats | tail -5           # how many matches
rg "old-domain\.com" -r "new-domain.com" -n         # preview replacement (prints, changes nothing)
```
Apply:
```bash
# macOS and Linux (GNU sed shown; on macOS use sed -i '' ...)   (ask first)
rg -l "old-domain\.com" -g '!node_modules' | xargs sed -i 's/old-domain\.com/new-domain.com/g'
```
```powershell
# Windows PowerShell, keeps UTF-8 without BOM in pwsh 7   (ask first)
rg -l "old-domain\.com" -g '!node_modules' | ForEach-Object {
  $t = Get-Content -LiteralPath $_ -Raw
  Set-Content -LiteralPath $_ -Value ($t -replace 'old-domain\.com', 'new-domain.com') -NoNewline
}
```
Verify: `rg -c "old-domain\.com"` prints nothing, `git diff --stat` matches the file list.

## Core moves
- Escape regex characters in the search: `.` becomes `\.`; use `rg -F` for fixed strings.
- Word boundaries prevent partial hits: `\bUser\b` will not touch `UserProfile`.
- Case variants: search `-i` first to see `Brand`, `BRAND`, `brand` and decide per variant.
- Exclude lockfiles, vendored code, binaries, `dist`, `build`, minified files and `.git`.
- Review with `git diff --word-diff` for long lines; revert a wrong file with `git checkout -- path` (ask first).
- One concern per commit: `chore: replace old-domain.com with new-domain.com`.
- Renaming identifiers in code is a different task: see `work-rename-symbol` or `work-codemod-refactor`.

## Pitfalls
- `sed -i` on macOS needs an empty suffix argument (`-i ''`), or it creates backup files with odd names.
- PowerShell 5.1 `Set-Content` writes ANSI or UTF-16 and breaks Arabic text. Use pwsh 7 or `-Encoding utf8` and check `git diff` for whole-file changes.
- Replacing inside secrets, migrations or historical changelogs can be wrong. Skip files where history must stay as written.
- CRLF files rewritten as LF show every line changed. Preserve line endings or set `.gitattributes`.

## Done when
- [ ] The preview was reviewed before applying.
- [ ] The old string is gone except in intentionally skipped files.
- [ ] `git diff` shows only the intended replacements, with no encoding or line-ending noise.
- [ ] Build and tests pass.
