---
id: qa-code-review-checklist
title: Code Review Checklist
category: quality
tags: [code-review, pull-requests, maintainability, checklist]
summary: Review pull requests for correctness, design, tests, readability and operability with a short checklist and kind, actionable comments.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Code Review Checklist

**Use when:** Reviewing someone's PR, self-reviewing before requesting review, or setting team review standards.

## Quick start
```bash
gh pr checkout 123 && gh pr diff 123 --name-only
git diff origin/main...HEAD --stat           # size check: aim for under 400 changed lines
npm test && npm run lint && npm run typecheck
```
```text
Comment prefixes (Conventional Comments)
blocking:   must change before merge (bug, data loss, security)
suggestion: better approach, author decides
question:   I do not understand X, can you explain?
nit:        style or naming, non-blocking
praise:     call out good work
```

## Core moves
- Correctness: does it do what the ticket says, including edge cases (empty, null, zero, huge, Arabic text, time zones)?
- Tests: new behaviour tested, failing-before and passing-after for bug fixes, no tests deleted to make CI pass.
- Design: logic in the right layer, no duplication of an existing helper, no premature abstraction.
- Readability: names reveal intent, functions do one thing, comments explain why not what.
- Operability: logs and metrics for new paths, errors handled, feature flags and migration safety (backward compatible schema changes).
- Security: run the security checklist on risky areas (sec-secure-code-review).
- Performance: N+1 queries, unbounded loops or lists, missing indexes on new queries.
- Review within one working day; first pass in under 60 minutes, focused on the most important issues.

## Pitfalls
- Nitpicking style that a formatter should enforce; automate it (qa-lint-format-setup).
- Rubber-stamping huge PRs; ask to split them.
- Comments without a suggested fix or reason.
- Reviewing only the diff and missing callers affected by the change.

## Done when
- [ ] Each checklist area was considered.
- [ ] All blocking comments are resolved; nits are optional.
- [ ] CI is green including tests, lint and type checks.
- [ ] The PR description explains what, why and how it was tested.
