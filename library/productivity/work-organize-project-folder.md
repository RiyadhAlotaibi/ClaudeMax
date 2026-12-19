---
id: work-organize-project-folder
title: Organizing a messy project folder
category: productivity
tags: [organization, folder-structure, cleanup, git-mv, conventions]
summary: Turn a cluttered project folder into a clear structure with an inventory, a target layout, git-tracked moves and fixed references.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Organizing a messy project folder

**Use when:** a project root has dozens of loose files (`final2.js`, `test-old/`, `New folder (3)`), or nobody knows where things belong.

## Quick start
```bash
# 1. Inventory (read only)
git status --short | head
find . -maxdepth 1 -mindepth 1 -not -name .git | sort                      # macOS/Linux
```
```powershell
Get-ChildItem -Force | Sort-Object LastWriteTime | Select-Object Mode, LastWriteTime, Length, Name
Get-ChildItem -Recurse -File | Group-Object Extension | Sort-Object Count -Descending | Select-Object Count, Name -First 15
```
2. Propose a target layout to the user before moving anything:
```
project/
  src/         app code
  public/      static assets served as-is
  scripts/     one-off and maintenance scripts
  docs/        notes, specs, decisions
  tests/       tests (or next to code, pick one)
  archive/     old experiments kept for reference
  README.md  .gitignore  .env.example
```
3. Commit the current state, then move with history: `git mv final2.js archive/final2.js` (ask first).
4. Fix references: `rg -n "final2|old-folder-name"` and update imports, HTML paths and scripts.
5. Build, run and test; commit as `chore: reorganize project structure`.

## Core moves
- Follow the framework's conventions first (Next.js `app/`, Vite `src/` and `public/`, Python `src/<package>/`), then add only what is missing.
- Names: lower-case, dashes, no spaces, no "final", "new", "v2-real". Version with git, not file names.
- Archive instead of delete; after a month without use, delete with the user's approval.
- Add a short `README.md` section "Where things live" with the layout above.
- Move generated output (`dist`, `build`, `*.log`) into `.gitignore` instead of the repo.
- Non-git folders: create a dated backup first (`7z a ../backup-2026-12-19.7z .`) (ask first).

## Pitfalls
- Moving files without updating references breaks builds; search for every moved name.
- Reorganizing and changing code in the same commit makes review impossible. Moves first, edits after.
- Breaking deploy paths (CI config, Dockerfile `COPY`, server roots). Check `.github/workflows`, `Dockerfile`, hosting config.

## Done when
- [ ] The user approved the target layout.
- [ ] Moves were done with `git mv` (or after a backup) in their own commit.
- [ ] Build, run and tests pass with no broken paths.
- [ ] The README explains where things live.
