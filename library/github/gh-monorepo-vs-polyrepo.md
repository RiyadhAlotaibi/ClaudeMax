---
id: gh-monorepo-vs-polyrepo
title: Monorepo vs polyrepo
category: github
tags: [monorepo, polyrepo, workspaces, turborepo, nx, repo-structure]
summary: Decide between one repo and many, and set up a monorepo with workspaces, path-filtered CI and CODEOWNERS when it fits.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Monorepo vs polyrepo

**Use when:** a product has several apps or packages (web, API, mobile, shared UI) and you must choose how to organize repos.

## Quick start
| Signal | Monorepo | Polyrepo |
| --- | --- | --- |
| Shared code changes often across apps | Yes | Painful (publish, bump, update) |
| Teams and release cycles are independent | Possible | Natural fit |
| Different access rules per project | Hard | Easy |
| Atomic change across API and client | One PR | Several PRs |
| Open-source pieces you want starred separately | Weaker | Each repo gets its own stars |

Minimal npm workspaces monorepo:
```text
repo/
  package.json        { "private": true, "workspaces": ["apps/*", "packages/*"] }
  apps/web/
  apps/api/
  packages/ui/
  packages/config/
```
```bash
npm install                                  # links workspaces (ask first)
npm run build -w apps/web
npx turbo run build test lint                # cached task runner (ask first to install turbo)
```
Path-filtered CI:
```yaml
on:
  pull_request:
    paths: ["apps/api/**", "packages/**"]
```

## Core moves
- Small team with shared code: start as a monorepo. Split later only when a part needs its own lifecycle.
- Tools: npm, pnpm or yarn workspaces for linking; Turborepo or Nx for caching and running only affected tasks.
- `CODEOWNERS` per folder gives review ownership inside one repo.
- Version packages independently with Changesets (`npx changeset`) if they are published.
- Polyrepo: share code via published packages and keep a template repo for consistent tooling.
- Open-source showcase: keep flagship projects in separate repos for discoverability, even if the private product is a monorepo.

## Pitfalls
- A monorepo without caching or path filters runs every test on every change and gets slow.
- Polyrepos with copy-pasted shared code drift apart; publish a package instead.
- Mixing private and public code in one public repo leaks private parts.

## Done when
- [ ] The choice and reasons are written in the README or an ADR.
- [ ] Monorepo: workspaces, task caching and path-filtered CI are set.
- [ ] Polyrepo: shared code is a versioned package.
- [ ] Ownership is defined with CODEOWNERS or repo permissions.
