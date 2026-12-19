---
id: report-project-status
title: Project Status Report
category: reports
tags: [project, status, rag, milestones, risks, weekly]
summary: Write a weekly project status report with RAG status, milestones, progress, risks, blockers and decisions needed in one page.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Project Status Report

**Use when:** a project (site build, app, store launch) needs a weekly update for the owner or client.

## Quick start
```markdown
# RiyadhShop v2, status week 50 (8 to 14 Dec 2026)
**Overall: AMBER**, checkout redesign slipped 4 days, launch date 1 Jan still holds.

| Area | Status | Note |
| --- | --- | --- |
| Scope | GREEN | No changes |
| Schedule | AMBER | Payment integration +4 days |
| Budget | GREEN | 62% spent, 65% done |
| Quality | GREEN | 0 open critical bugs |

## Milestones
| Milestone | Planned | Forecast | Status |
| --- | --- | --- | --- |
| Catalogue live on staging | 1 Dec | 1 Dec | Done |
| Checkout with Mada and Apple Pay | 10 Dec | 14 Dec | Late |
| Load test 500 users | 20 Dec | 20 Dec | On track |

## Done this week
- Product pages, reviews widget, Arabic SEO slugs.
## Next week
- Finish payment webhooks, run ZATCA QR test invoices.
## Risks and blockers
- R1 (High): payment gateway live keys need CR copy. Owner: Riyadh, due 16 Dec.
## Decisions needed
- Approve COD limit of SAR 1,500 by 15 Dec.
```

## Core moves
- RAG rules written once: Green on plan; Amber up to 10% late or over budget with a recovery plan; Red beyond that or without a plan.
- Overall status equals the worst area unless explained in one sentence.
- Forecast dates sit next to planned dates. Never silently move the plan.
- Earned value check: percent budget spent vs percent work done. Spend ahead of progress by more than 10 points is Amber.
- Every risk has likelihood, impact, owner and due date. Every blocker has a named person who can remove it.
- "Decisions needed" is the most important section for the reader. Keep it at the top if it is not empty.
- One page. Link to the board (GitHub Projects, Jira) for detail.

## Pitfalls
- Watermelon status: green outside, red inside. If any milestone is late, overall cannot be green.
- Listing activities instead of outcomes ("worked on checkout" vs "checkout accepts Mada on staging").
- Risks with no owner never get handled.

## Done when
- [ ] Overall RAG and one-line reason at the top.
- [ ] Milestones show planned and forecast dates.
- [ ] Each risk and blocker has an owner and date.
- [ ] Decisions needed are explicit, or the section says "None".
