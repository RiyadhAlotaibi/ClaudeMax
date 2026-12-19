---
id: work-commit-ready-changes
title: Writing clear, commit-ready changes
category: productivity
tags: [git, commits, conventional-commits, diff, staging, review]
summary: Shape work into small, reviewable commits with focused diffs, staged hunks and messages that explain why, ready for the user to commit.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Writing clear, commit-ready changes

**Use when:** finishing any code or content change, so the user can review and commit (or ask Claude to commit) with confidence.

## Quick start
```bash
git status --short                 # what changed
git diff --stat                    # size per file
git diff                           # read every hunk before proposing a commit
git add -p                         # stage hunk by hunk (interactive: the user runs this)
git add src/cart.ts tests/cart.test.ts     # or stage explicit paths
git diff --cached --stat           # confirm the staged set
```
Message template:
```
fix(cart): round VAT per line instead of per order

Totals were off by up to 0.05 SAR on orders with many items because VAT
was rounded once at the end. Round each line to 2 decimals, matching the
invoice rules.

Closes #42
```

## Core moves
- One logical change per commit: a bug fix, a refactor, a feature slice. If the message needs "and", split it.
- Subject line: imperative mood, at most 72 characters, a type prefix when the repo uses Conventional Commits (`feat`, `fix`, `refactor`, `docs`, `test`, `chore`).
- Body: why the change was needed and any trade-off; the diff already shows what.
- Keep formatting-only and rename-only changes in separate commits so behavior changes stay readable.
- Run the project's checks before proposing the commit: `npm test`, `npm run lint`, `npx tsc --noEmit`, or `pytest -q`.
- Never stage secrets or local files: check `git diff --cached --name-only` for `.env`, keys, `*.pem`, `settings.local.json`.
- Follow the repository's own rules for commit trailers and authorship (some owners do not want co-author lines). Check memory and CLAUDE.md before committing.
- Commit or push only when the user asks; if on the default branch, create a branch first: `git switch -c fix/cart-vat`.

## Pitfalls
- `git add .` sweeps in build output, logs and secrets. Stage paths explicitly.
- Amending or force-pushing shared history. Prefer a new commit; never force-push without explicit approval.
- Vague messages ("update", "fix stuff") make history useless. Name the area and the reason.
- Skipping hooks with `--no-verify` to get past a failing check. Fix the cause instead.

## Done when
- [ ] Each commit has one purpose and a clear message.
- [ ] The staged diff contains no secrets, debug prints or unrelated files.
- [ ] Project checks pass on the staged state.
- [ ] Nothing was pushed or committed without the user's request.
