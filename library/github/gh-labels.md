---
id: gh-labels
title: Labels that make triage fast
category: github
tags: [labels, triage, issues, good-first-issue, gh-cli]
summary: Set up a small, consistent label set for type, priority and status, and manage it with gh label commands.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Labels that make triage fast

**Use when:** a repo has default or messy labels, or issues pile up without priority.

## Quick start
```bash
# (ask first) creates or updates labels on the repo
gh label create "bug"              --color D73A4A --description "Something is broken" --force
gh label create "feature"          --color 1D76DB --description "New capability" --force
gh label create "docs"             --color 0E8A16 --description "Documentation" --force
gh label create "priority: high"   --color B60205 --description "Fix this week" --force
gh label create "priority: low"    --color C5DEF5 --description "Nice to have" --force
gh label create "needs-triage"     --color FBCA04 --description "Not reviewed yet" --force
gh label create "good first issue" --color 7057FF --description "Small, well defined" --force
gh label create "help wanted"      --color 008672 --description "Maintainer welcomes a PR" --force
gh label list
gh label clone OWNER/template-repo --force     # copy a set to another repo (ask first)
```

## Core moves
- Three families only: type (`bug`, `feature`, `docs`), priority (`priority: high/low`), status (`needs-triage`, `blocked`).
- Keep `good first issue` and `help wanted` exactly spelled; GitHub and sites like goodfirstissue.dev surface them.
- A good first issue includes: the file to change, expected behavior and how to test.
- One color per family keeps the board readable.
- Auto-apply `needs-triage` from issue forms; remove it after the first maintainer reply.
- Label PRs too, so release notes group changes (see gh-releases-changelog).
- Delete unused default labels: `gh label delete "wontfix" --yes` (ask first).

## Pitfalls
- 40 labels nobody uses; nobody can triage with them.
- Renaming labels breaks saved searches and automations that match the old name.
- `good first issue` on vague or large tasks frustrates newcomers.

## Done when
- [ ] Labels follow type, priority and status families.
- [ ] At least 3 well-written good first issues exist on a public project.
- [ ] Issue forms apply labels automatically.
- [ ] Unused labels are removed.
