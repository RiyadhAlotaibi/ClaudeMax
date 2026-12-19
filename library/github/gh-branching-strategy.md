---
id: gh-branching-strategy
title: Branching strategy
category: github
tags: [branching, trunk-based, github-flow, git-flow, merge, squash]
summary: Choose GitHub Flow or trunk-based development, name branches well, keep them short-lived and pick a merge method.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Branching strategy

**Use when:** starting a project with collaborators, or when long-lived branches keep causing painful merges.

## Quick start
GitHub Flow (default for most projects):
```bash
git switch main && git pull
git switch -c feat/arabic-pdf
# commit work
git push -u origin feat/arabic-pdf          # (ask first)
gh pr create --fill --draft                 # (ask first)
# after review and green CI
gh pr merge --squash --delete-branch        # (ask first)
```
| Strategy | Best for | Shape |
| --- | --- | --- |
| GitHub Flow | apps and libraries with continuous deploy | `main` + short feature branches |
| Trunk-based | teams with strong CI and feature flags | commits to `main` daily, branches under 1 day |
| Release branches | software with supported old versions | `main` + `release/1.x` for patches |
| Git Flow | rarely needed today | `develop`, `release/*`, `hotfix/*` |

## Core moves
- Branch names: `feat/...`, `fix/...`, `docs/...`, `chore/...`, lowercase with hyphens.
- Keep branches alive less than 3 days; rebase on `main` daily: `git pull --rebase origin main`.
- `main` is always deployable; protect it (see gh-protected-branches).
- Merge method: squash for clean history per PR; rebase merge for curated commits; merge commits for release branches.
- Set the allowed methods in Settings, General, Pull Requests, and enable "Automatically delete head branches".
- Hide unfinished features behind flags instead of holding a giant branch.
- Hotfix: branch from the release tag, fix, tag a patch, then cherry-pick into `main`.

## Pitfalls
- A `develop` branch that drifts from `main` for weeks creates merge pain without benefit for small teams.
- Rebasing a branch others have pulled; only rebase your own branches.
- Huge PRs (over 400 changed lines) get shallow reviews; split them.

## Done when
- [ ] The chosen strategy is written in CONTRIBUTING.md.
- [ ] Branch naming and merge method are consistent.
- [ ] Merged branches are deleted automatically.
- [ ] `main` stays deployable at all times.
