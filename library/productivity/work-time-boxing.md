---
id: work-time-boxing
title: Time-boxing big tasks
category: productivity
tags: [time-boxing, planning, focus, milestones, scope, pomodoro]
summary: Split large tasks into fixed time boxes with a clear output each, check in at the boundary, and cut scope instead of overrunning.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Time-boxing big tasks

**Use when:** a task is large or fuzzy ("build the store", "clean up the whole repo"), risks endless polishing, or has a deadline.

## Quick start: the box plan
```markdown
Goal: launch-ready product page by Thursday
Box 1 (90 min): layout skeleton with real copy, desktop only       -> output: page renders
Box 2 (60 min): mobile layout and RTL check                         -> output: screenshots 390px
Box 3 (60 min): product data from API, loading and empty states     -> output: demo on localhost
Box 4 (45 min): polish (motion, images, SEO tags)                   -> output: Lighthouse >= 90
Buffer (30 min): fixes from review
```
At each boundary: stop, show the output, decide continue, cut, or re-plan.

## Core moves
- Every box ends with something visible: a running page, a passing test, a document section. "Worked on it" is not an output.
- Box sizes: 25 to 90 minutes for focused work. A box longer than 2 hours hides uncertainty; split it.
- Order by risk: do the unknown or risky part first (API access, a library that might not work) so surprises appear early.
- When a box runs out: ship what exists if it meets the output, otherwise write down what is left and cut scope or ask the user for more time. Do not silently overrun.
- Keep a "later" list for ideas that appear mid-box; do not chase them now.
- Track actuals next to estimates (`Box 2: planned 60, took 85`) to estimate better next time (`work-estimating`).
- For Claude sessions: state the box plan at the start, report at each boundary in two lines (done, next).

## Pitfalls
- Polishing early boxes (pixel-perfect header) while core features are missing. Breadth first, then depth.
- No buffer: something always breaks. Reserve 15 to 20 percent.
- Moving deadlines instead of cutting scope. Cut the least valuable part first.

## Done when
- [ ] The task is split into boxes with a concrete output each.
- [ ] Each finished box produced its output and was reported.
- [ ] Overruns were handled by a cut or an explicit re-plan.
- [ ] Actual times are recorded for future estimates.
