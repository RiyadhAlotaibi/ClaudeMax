---
id: qa-coverage-that-matters
title: Coverage That Matters
category: quality
tags: [coverage, metrics, branch-coverage, risk]
summary: Use coverage as a map of untested risk, not a score: branch coverage on critical code, diff coverage gates and mutation checks.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Coverage That Matters

**Use when:** Setting coverage goals, arguing about a percentage target, or deciding where to add tests next.

## Quick start
```bash
npx vitest run --coverage --coverage.reporter=text --coverage.reporter=lcov
pytest --cov=shop --cov-branch --cov-report=term-missing:skip-covered
dotnet test --collect:"XPlat Code Coverage" && reportgenerator -reports:**/coverage.cobertura.xml -targetdir:cov
# Diff coverage: only the lines changed in this PR
diff-cover coverage.xml --compare-branch=origin/main --fail-under=80
```

## Core moves
- Line coverage says code ran, not that it was checked; pair it with assertions review and mutation testing (qa-mutation-testing).
- Prefer branch coverage (`--cov-branch`, `all: true`): untested `else` paths are where bugs hide.
- Gate on diff coverage (e.g. 80 percent of changed lines) instead of a global number that legacy code drags down.
- Set higher targets for critical modules (payments, permissions, pricing: 90 percent branches) and lower for glue code.
- Read the uncovered-lines report and ask: what is the risk if this line is wrong? Test the risky ones.
- Exclude generated code, migrations and thin framework wiring from the denominator, with comments explaining why.
- Track the trend in CI (Codecov, Coveralls or a simple badge); a sudden drop deserves a look.

## Pitfalls
- Writing assertion-free tests to hit a number.
- A 100 percent mandate creating tests for getters while integration paths stay untested.
- Excluding hard files from coverage to raise the score.
- Comparing coverage between projects with different tools and settings.

## Done when
- [ ] Branch coverage is collected and reported in CI.
- [ ] PRs are gated on diff coverage.
- [ ] Critical modules meet their higher target.
- [ ] Exclusions are listed with reasons.
