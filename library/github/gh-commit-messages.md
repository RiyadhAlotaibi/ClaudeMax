---
id: gh-commit-messages
title: Commit message style
category: github
tags: [commits, conventional-commits, commitlint, history, messages]
summary: Write Conventional Commit messages with a clear subject, a why-focused body and footers, and enforce them with commitlint.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Commit message style

**Use when:** writing any commit, setting team rules, or preparing automated changelogs.

## Quick start
```text
feat(cart): keep cart items after login

Guest carts were dropped when the user signed in, so people lost items
and abandoned checkout. Merge the guest cart into the account cart on
login and dedupe by SKU.

Closes #118
```
Format: `type(scope): subject`, blank line, body, blank line, footers.

| Type | Use for | Version bump |
| --- | --- | --- |
| `feat` | new user-facing capability | minor |
| `fix` | bug fix | patch |
| `docs` | documentation only | none |
| `refactor` | code change, no behavior change | none |
| `perf` | faster or lighter | patch |
| `test`, `build`, `ci`, `chore` | tooling | none |
| `feat!` or `BREAKING CHANGE:` footer | breaking API change | major |

## Core moves
- Subject: imperative mood ("add", not "added"), lowercase after the colon, no period, at most 72 characters.
- Body explains why and what changed in behavior, wrapped at 72 characters. The diff already shows how.
- One logical change per commit; if the subject needs "and", split it.
- Footers: `Closes #12`, `Refs #40`, `BREAKING CHANGE: config key renamed`.
- Enforce locally with commitlint: `npm i -D @commitlint/cli @commitlint/config-conventional husky` (ask first), then `echo "export default { extends: ['@commitlint/config-conventional'] };" > commitlint.config.js`.
- When squash merging, the PR title becomes the commit; lint PR titles instead.
- Only add co-author trailers when the project owner wants them; this pack's author prefers commits without extra AI co-author lines.

## Pitfalls
- "update", "fix stuff", "wip" subjects make history and blame useless.
- Mixing formatting changes with logic changes hides the real diff; commit formatting separately.
- Long subjects get cut in `git log --oneline` and GitHub lists.

## Done when
- [ ] Every commit follows `type(scope): subject`.
- [ ] Bodies explain why for non-trivial changes.
- [ ] commitlint or PR title linting runs in hooks or CI.
- [ ] Breaking changes are flagged with `!` or a footer.
