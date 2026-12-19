---
id: idea-github-portfolio-ladder
title: GitHub portfolio project ladder
category: ideas
tags: [portfolio, github, career, projects, learning]
summary: Plan a ladder of portfolio projects from small to impressive, each proving one new skill employers or clients look for.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# GitHub portfolio project ladder

**Use when:** you want a GitHub profile that gets interviews or clients, and you do not know what to build next.

## Quick start
```text
Rung 1 (1 weekend): a tool you use daily. Proves: you ship.
Rung 2 (1 week):    a full-stack app with auth and a database. Proves: real apps.
Rung 3 (2 weeks):   integrate an external API or payment sandbox. Proves: real-world glue.
Rung 4 (3 weeks):   tests, CI, Docker, deployed URL. Proves: professional habits.
Rung 5 (1 month):   something people outside your circle use (10+ users or 50+ stars). Proves: impact.
Each rung: README with problem, screenshot, live link, stack, what you learned.
```

## Example run
Developer: CS graduate in Riyadh aiming for e-commerce roles.
- Rung 1: a CLI that converts Salla order exports to a clean Arabic PDF invoice.
- Rung 2: "Souq Notes", a small store admin with login and products in Postgres.
- Rung 3: add a payment gateway sandbox (test mode only) and SMS order confirmation in sandbox.
- Rung 4: Playwright tests, GitHub Actions, Docker, deployed on a 5 USD VPS.
- Rung 5: open-source the invoice CLI; post it in Saudi Salla merchant groups; 30 merchants use it.
Pinned repos: rungs 3, 4 and 5. Profile README in Arabic and English.

## Core moves
- Each project must answer "what can this person do for me?" for a reader in 30 seconds.
- Real users beat complex code. A small tool 30 people use outshines a clone.
- Pin 4 to 6 repos; archive tutorial copies.
- Write commit messages and issues like a professional; reviewers read them.

## Pitfalls
- Ten half-finished projects. Finish and deploy fewer.
- Tutorial clones (to-do apps, weather apps) as the main showcase.
- Secrets committed to public repos. Use `.env` and `.gitignore`.

## Done when
- [ ] 5 rungs planned with dates.
- [ ] Each shipped project has a live link and screenshot.
- [ ] Profile README explains who you are and what you build.
