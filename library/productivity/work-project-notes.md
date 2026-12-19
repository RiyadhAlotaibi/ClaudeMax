---
id: work-project-notes
title: Note taking and a knowledge base for projects
category: productivity
tags: [notes, knowledge-base, markdown, decisions, adr, obsidian]
summary: Keep a small Markdown knowledge base per project with a log, decisions, how-tos and a glossary that Claude and humans can search.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Note taking and a knowledge base for projects

**Use when:** a project lasts more than a week, several people or sessions touch it, or the same questions keep coming back ("how do we deploy again?").

## Quick start: create the structure
```bash
mkdir -p docs/decisions docs/howto
cat > docs/README.md <<'MD'
# Project notes
- log.md: dated work log, newest on top
- decisions/: one file per decision (NNNN-title.md)
- howto/: step-by-step recipes that worked
- glossary.md: project words and their meaning
MD
```
Daily log entry format (`docs/log.md`):
```markdown
## 2026-12-19
- Done: checkout VAT rounding fixed (commit a1b2c3d)
- Learned: Salla webhook retries 3 times with 5 minute gaps
- Next: add refund flow tests
- Blocked: waiting for payment sandbox keys from the user
```

## Decision record (`docs/decisions/0003-use-postgres.md`)
```markdown
# 0003 Use Postgres instead of MongoDB
Date: 2026-12-19  Status: accepted
Context: orders need joins and transactions; reports are SQL-heavy.
Decision: Postgres 17 on the existing VPS.
Consequences: migrate 2 collections; team learns SQL migrations.
```

## Core moves
- Write the note at the moment of learning, in 1 to 3 lines. Long notes do not get written.
- How-tos are tested commands, copy-paste ready, with the date they last worked.
- Search before asking: `rg -n -i "deploy" docs/` is faster than re-deriving.
- Link instead of duplicating: reference commits, issues and files by path.
- Keep a `CLAUDE.md` in the repo root with the 10 facts any session must know (stack, commands, conventions, do-not-touch areas); move details into `docs/`.
- Obsidian or VS Code both work on the same folder; plain Markdown stays portable.
- Personal notes and project notes stay separate; on shared PCs, each person keeps their own (`work-folder-per-person`).

## Pitfalls
- Notes with secrets (passwords, tokens, customer data). Store references ("token in password manager, item: Salla sandbox"), never values.
- One giant `notes.md` that nobody can navigate. Split by type: log, decisions, how-to, glossary.
- Stale how-tos that fail. Update or delete them when they break.

## Done when
- [ ] `docs/` exists with log, decisions, how-to and glossary.
- [ ] Today's work and any decision are recorded.
- [ ] No secrets are in the notes.
