<!--
  ClaudeMax - the all-in-one skill pack for Claude, by Riyadh Alotaibi
  Copyright (c) 2026 Riyadh Alotaibi (https://github.com/RiyadhAlotaibi)
  Licensed under the MIT License. See LICENSE in the project root.
-->

# Writing a ClaudeMax playbook

ClaudeMax has two layers:

- **Core skills** in `skills/`: about 20 skills Claude loads by name. They route work.
- **The library** in `library/<category>/<id>.md`: hundreds of focused playbooks. Claude finds
  them with `node scripts/library.mjs search "<words>"` and reads only the one it needs, so the
  library can grow without slowing Claude down.

## File format

```markdown
---
id: lang-rust
title: Rust
category: languages
tags: [systems, memory-safety, cargo, async]
summary: Build fast, memory-safe programs and CLIs with Cargo, ownership and async Tokio.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Rust

**Use when:** one or two sentences on exactly when this playbook applies.

## Quick start
Concrete commands or a minimal working snippet.

## Core moves
5 to 9 bullets. Each one specific: a command, an API, a number, a rule of thumb.

## Pitfalls
3 to 6 bullets of real mistakes and their fix.

## Done when
3 to 6 checklist bullets (`- [ ] ...`) that prove the work is finished.
```

Optional extra sections (`## Snippet`, `## Recipe`, `## Variations`) are welcome when they add
something concrete.

## Rules

1. `id` is kebab-case, starts with the category prefix (see the table), and is unique.
2. `summary` is one line, at most 150 characters, and says what the playbook makes possible.
3. 30 to 90 lines. Dense, concrete, no filler ("In today's world", "It is important to note").
4. Every playbook contains at least one real command, code snippet, value or measurable rule.
5. Write in English. Arabic examples are welcome inside code or quotes.
6. Never use the em dash, en dash, middle dot, bullet character or emoji. Use "-" and ",".
7. Security content is defensive only: hardening, detection, secure coding, response. No
   malware, no exploitation of systems you do not own, no credential theft.
8. Any command that changes the system (install, delete, update, registry, network) is marked
   with "(ask first)" so Claude confirms with the user before running it.
9. No two playbooks cover the same thing. Search the library before adding one.

## Categories

| Prefix | Folder | Scope |
| --- | --- | --- |
| `lang-` | `languages` | One programming or markup language each |
| `db-` | `databases` | Database engines, modelling, queries, data engineering |
| `web-` | `web-design` | Websites and frontend in the ClaudeMax house style |
| `motion-` | `animation` | Animation and motion design |
| `video-` | `video` | Video production, editing, motion graphics |
| `brand-` | `brand-design` | Logos, brand identity, ads, graphics |
| `type-` | `typography` | Fonts, Arabic typography, i18n, RTL |
| `api-` | `backend` | Backends, APIs, architecture |
| `app-` | `apps` | Mobile and desktop apps |
| `sec-` | `security` | Defensive security |
| `qa-` | `quality` | Testing, debugging, code quality, performance |
| `ai-` | `ai-agents` | AI, LLMs and agents |
| `idea-` | `ideas` | Idea generation and creative thinking methods |
| `ops-` | `devops` | DevOps, cloud, CI/CD |
| `gh-` | `github` | GitHub and open source publishing |
| `pc-` | `pc-care` | Windows, macOS and Linux care and maintenance |
| `auto-` | `automation` | Browser and device automation |
| `work-` | `productivity` | Editing files, refactors, everyday productivity |
| `report-` | `reports` | Reports, documents, data analysis and charts |
| `shop-` | `ecommerce` | Online stores, Salla, Shopify, payments |

## House style (used by design playbooks)

Design tokens live in `skills/design-system/assets/claudemax.css`:

- Variables: `--cm-bg`, `--cm-surface`, `--cm-ink`, `--cm-muted`, `--cm-line`, `--cm-accent`,
  `--cm-accent-2`, `--cm-grad`, `--cm-radius`, `--cm-shadow`, `--cm-ease`.
- Themes (`data-theme` on `<html>`): `shop` (RiyadhShop white and warm bronze), `night`
  (Riyadh brand, lime #C8F58A and green #22C9A0 on #0F1311), `gold`, `royal-gold`, `rose`,
  `emerald`, `mint`, `grape`, `soft-dark`, `noir`.
- Fonts: Inter and Instrument Serif for Latin, IBM Plex Sans Arabic for Arabic, plus the font
  pack in `skills/fonts/fonts.json`.
- Feel: white space, large serif headlines with an italic accent word, pill buttons, soft
  shadows, 14 to 28 px radii, calm motion on a `cubic-bezier(.2,.7,.2,1)` ease.
