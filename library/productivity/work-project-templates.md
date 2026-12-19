---
id: work-project-templates
title: Project templates and scaffolding
category: productivity
tags: [templates, scaffolding, degit, cookiecutter, github-template, boilerplate]
summary: Start new projects in minutes from a maintained template with the house setup, using degit, GitHub templates, cookiecutter or a script.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Project templates and scaffolding

**Use when:** starting the same kind of project again (landing page, store theme, API, CLI tool) and the first hour is always the same setup.

## Quick start: copy a template without its history
```bash
npx degit your-user/site-template my-new-site      # copies latest files, no .git
cd my-new-site && git init && npm install           # (ask first) installs dependencies
```
GitHub template repositories: mark the repo as a template in its settings, then `gh repo create my-new-site --template your-user/site-template --private --clone` (ask first; creates a repository).

## Parameterized templates (cookiecutter)
```bash
pipx install cookiecutter                           # (ask first)
cookiecutter gh:your-user/api-template               # asks: project_name, author, port
```
`cookiecutter.json`:
```json
{ "project_name": "My API", "project_slug": "{{ cookiecutter.project_name.lower().replace(' ', '-') }}", "port": "8080" }
```

## What a good template contains
```
README.md            purpose, setup in 3 commands, scripts table
.editorconfig        indent, charset utf-8, final newline
.gitignore           node_modules, dist, .env, *.log, .DS_Store
.env.example         every variable with a fake value and a comment
package.json         dev, build, test, lint, format scripts
src/                 one working example screen or endpoint
tests/               one passing test
.github/workflows/ci.yml   install, lint, test on push
CLAUDE.md            stack, commands, conventions for Claude sessions
LICENSE              MIT or the owner's choice
```

## Core moves
- Official starters first (`npm create vite@latest`, `npx create-next-app@latest`, `uv init`, `cargo new`), then layer the house template on top.
- Keep templates small and runnable: `npm install && npm run dev` must work on a fresh clone.
- Update the template whenever a project improves the setup; date the change in the template's changelog.
- Placeholders that must be replaced use one obvious marker (`__PROJECT_NAME__`); check with `rg "__[A-Z_]+__"` after scaffolding.
- Design projects: include the ClaudeMax tokens (`claudemax.css` variables, fonts) in the web template so every site starts on-brand.

## Pitfalls
- Templates that ship old dependency versions. Run `npm outdated` and refresh quarterly.
- Copying `.env` with real values into the template. Only `.env.example` with fakes.
- Over-engineered templates (auth, DB, queues) for a landing page. Have small and full variants.

## Done when
- [ ] A new project is created from the template with one or two commands.
- [ ] Install, dev, test and lint work on the fresh copy.
- [ ] No placeholders or secrets remain.
