---
id: qa-mutation-testing
title: Mutation Testing
category: quality
tags: [mutation-testing, stryker, mutmut, pitest]
summary: Measure how well tests catch bugs by mutating code with Stryker, mutmut or PIT, and strengthen tests where mutants survive.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Mutation Testing

**Use when:** Coverage is high but you doubt the tests actually assert anything, or you want to harden tests on critical logic like pricing or permissions.

## Quick start
```bash
# JavaScript/TypeScript
npm i -D @stryker-mutator/core @stryker-mutator/vitest-runner   # (ask first)
npx stryker run --mutate "src/pricing/**/*.ts"
# Python
pip install mutmut   # (ask first)
mutmut run --paths-to-mutate shop/pricing.py && mutmut results
# Java (Gradle plugin info.solidsoft.pitest)
./gradlew pitest
# .NET
dotnet tool install -g dotnet-stryker   # (ask first)
dotnet stryker
```

## Core moves
- A mutant is a small code change (`>` to `>=`, `+` to `-`, removing a call); a good test suite kills it by failing.
- Mutation score = killed / total; aim for 80 percent or more on critical modules, not the whole repo.
- Scope runs to the code you care about (`--mutate`, `paths_to_mutate`); full-repo runs are slow.
- Read survivors one by one: each points to a missing assertion or a missing edge-case test.
- Equivalent mutants (no behaviour change) exist; mark them ignored rather than writing odd tests.
- Run incrementally in CI on changed files (`stryker run --incremental`) or nightly for full runs.

## Pitfalls
- Chasing 100 percent mutation score everywhere costs more than it returns.
- Slow test suites make mutation testing impractical; speed up unit tests first.
- Tests asserting only that 'no exception was thrown' kill almost no mutants.
- Running mutation tests against integration suites with real databases takes hours.

## Done when
- [ ] Critical modules have a mutation score of 80 percent or more.
- [ ] Surviving mutants are triaged: tests added or marked equivalent.
- [ ] Mutation runs are scheduled (nightly or incremental in PRs).
- [ ] The HTML report is published as a CI artifact.
