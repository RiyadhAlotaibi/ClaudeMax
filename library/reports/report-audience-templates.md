---
id: report-audience-templates
title: Report Templates by Audience
category: reports
tags: [templates, ceo, engineer, client, audience, structure]
summary: Shape the same findings into the right report for a CEO, an engineer or a client: length, order, language, numbers and visuals.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Report Templates by Audience

**Use when:** before writing any report, to decide length, depth and tone from who will read it.

## Quick start
| | CEO / owner | Engineer | Client |
| --- | --- | --- | --- |
| Length | 1 page + appendix | As long as needed | 3 to 8 pages |
| First thing | Decision and money impact | What broke, where, how to reproduce | Outcome delivered vs promised |
| Units | SAR, %, days | ms, errors, versions, file paths | Business results, dates |
| Visuals | 3 KPI cards, 1 chart | Logs, diffs, traces, tables | Before and after, polished charts |
| Tone | Direct, no jargon | Precise, technical | Warm, confident, branded |
| Ends with | One ask with deadline | Next steps and owners | Next phase and how to reach you |

## Recipe
CEO one-pager:
```text
Headline sentence | 3 KPI cards | 3 bullets (what happened, why, what next) | Ask | Risks (max 2)
```
Engineer report:
```text
Summary | Environment (versions, commit SHA) | Timeline | Root cause | Evidence (logs, queries)
| Fix (diff or PR link) | Tests added | Follow-ups with tickets
```
Client report:
```text
Cover (client logo + house style) | Goals recap | What we delivered | Results with numbers
| Screenshots before/after | What is next | Contact
```

## Core moves
- Write findings once in a neutral data file, then render per audience. Numbers never differ between versions.
- CEO: translate every technical item into cost, revenue, risk or time. "LCP 4.1 s" becomes "slow product pages, likely losing 10 to 20% of mobile buyers".
- Engineer: include exact commands, versions and reproduction steps; skip persuasion.
- Client: lead with outcomes, keep internal issues out, keep problems honest with the fix already planned.
- Arabic-speaking owners: offer the CEO page in Arabic (see report-arabic-rtl), technical appendix can stay English.
- Use the house theme `shop` for clients, `gold` or `royal-gold` for formal board packs.

## Pitfalls
- Sending the engineer report to the CEO. It reads as noise and the ask gets lost.
- Client reports that hide problems. Clients find out; state the issue and the plan.
- Different numbers across versions because each was typed by hand.

## Done when
- [ ] Audience named and the matching template used.
- [ ] Length within the template limits.
- [ ] All versions share one data source.
