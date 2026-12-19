---
id: gh-git-basics
title: Git basics done right
category: github
tags: [git, basics, staging, branches, remote, gitignore, undo]
summary: Daily Git done safely: setup, staging hunks, branching, pulling with rebase, undoing mistakes and a solid .gitignore.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Git basics done right

**Use when:** starting with Git, setting up a new machine, or recovering from a common mistake.

## Quick start
```bash
git config --global user.name "Riyadh Alotaibi"
git config --global user.email "ID+USERNAME@users.noreply.github.com"   # keeps your email private
git config --global init.defaultBranch main
git config --global pull.rebase true
git config --global core.autocrlf input     # on Windows use: true

git init && git add . && git commit -m "chore: initial commit"
git remote add origin https://github.com/OWNER/REPO.git
git push -u origin main                      # (ask first)
```
Everyday loop:
```bash
git switch -c feat/search
git status
git add -p                                   # stage hunk by hunk
git commit -m "feat: add search box"
git pull                                     # rebases on top of remote
git push -u origin feat/search               # (ask first)
```
Undo table:
| Mistake | Fix |
| --- | --- |
| Unstage a file | `git restore --staged file` |
| Discard local edits to a file | `git restore file` (ask first, edits are lost) |
| Fix last commit message (not pushed) | `git commit --amend` |
| Undo last commit, keep changes | `git reset --soft HEAD~1` |
| Undo a pushed commit | `git revert <sha>` |
| Find a lost commit | `git reflog` then `git switch -c rescue <sha>` |

## Core moves
- Commit small and often; one logical change per commit.
- `git diff --staged` before every commit to see exactly what goes in.
- Create `.gitignore` first: `node_modules/`, `dist/`, `.env*`, `!.env.example`, `*.log`, `.DS_Store`, `Thumbs.db`.
- Never commit secrets; if one slips in, rotate it first (see gh-rewrite-history).
- Use `git switch` and `git restore` instead of the overloaded `git checkout`.
- `git log --oneline --graph --decorate -20` gives a quick picture of history.
- Pushed history is shared: use `revert`, not `reset`, on shared branches.

## Pitfalls
- `git add .` picks up `.env` or large files when `.gitignore` is missing.
- Line ending churn on Windows; add `.gitattributes` with `* text=auto`.
- Working directly on `main` makes reviews and rollbacks hard; branch for every change.
- `git push --force` on shared branches erases teammates' work; use `--force-with-lease` on your own branches only.

## Done when
- [ ] Identity, default branch and pull strategy are configured.
- [ ] `.gitignore` covers dependencies, builds and env files.
- [ ] Work happens on branches and merges through PRs.
- [ ] You can undo any of the common mistakes above without searching.
