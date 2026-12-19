---
id: gh-cli-essentials
title: gh CLI essentials
category: github
tags: [gh-cli, pull-requests, issues, repos, actions, automation]
summary: Drive GitHub from the terminal with gh: repos, PRs, issues, Actions runs, releases, JSON output and aliases.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# gh CLI essentials

**Use when:** creating repos, reviewing PRs, checking CI or scripting GitHub without opening the browser.

## Quick start
```bash
winget install --id GitHub.cli        # Windows (ask first); macOS: brew install gh
gh auth login                          # browser flow, HTTPS, the user signs in
gh auth status
```
| Task | Command |
| --- | --- |
| New public repo from this folder | `gh repo create my-tool --public --source . --push` (ask first) |
| Clone | `gh repo clone OWNER/REPO` |
| Open PR from current branch | `gh pr create --fill` (ask first) |
| Check out a PR locally | `gh pr checkout 42` |
| PR status and checks | `gh pr status`, `gh pr checks 42 --watch` |
| Review | `gh pr review 42 --approve -b "Looks good"` (ask first) |
| Merge | `gh pr merge 42 --squash --delete-branch` (ask first) |
| Issues | `gh issue list -l bug`, `gh issue create -t "Title" -b "Body"` (ask first) |
| Actions | `gh run list`, `gh run watch`, `gh run view --log-failed`, `gh run rerun <id> --failed` |
| Releases | `gh release create v1.0.0 --generate-notes` (ask first) |
| Open in browser | `gh browse`, `gh pr view 42 --web` |

## Core moves
- `--json` plus `--jq` gives script-friendly output: `gh pr list --json number,title,author --jq '.[] | "\(.number) \(.title)"'`.
- `gh api` reaches any REST or GraphQL endpoint with your auth (see gh-api-curl).
- Aliases: `gh alias set prs 'pr list --author @me'`.
- Work across repos with `-R OWNER/REPO`.
- `gh run view --log-failed` is the fastest way to read why CI broke.
- Extensions add commands: `gh extension install dlvhdr/gh-dash` (ask first) for a PR dashboard.
- Search: `gh search repos "arabic font" --stars ">100" --limit 10`.

## Pitfalls
- Running write commands against the wrong repo: check `gh repo view` or pass `-R` explicitly.
- `gh auth login` with a pasted token stores it; prefer the browser flow and the system keychain.
- Scripts that parse human output break on updates; use `--json`.

## Done when
- [ ] `gh auth status` shows the right account.
- [ ] Common PR, issue and run tasks are done from the terminal.
- [ ] Scripts use `--json` output.
- [ ] Destructive commands were confirmed before running.
