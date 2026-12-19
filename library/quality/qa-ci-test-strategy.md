---
id: qa-ci-test-strategy
title: CI Test Strategy
category: quality
tags: [ci, github-actions, test-pyramid, pipelines]
summary: Design a fast, trustworthy CI pipeline: test pyramid, staged jobs, caching, sharding, required checks and nightly heavy suites.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# CI Test Strategy

**Use when:** Setting up CI for a project, or the existing pipeline is slow, flaky or not trusted to block bad merges.

## Quick start
```yaml
# .github/workflows/ci.yml
name: ci
on: [pull_request]
permissions: { contents: read }
concurrency: { group: ci-${{ github.ref }}, cancel-in-progress: true }
jobs:
  fast:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: 22, cache: npm }
      - run: npm ci
      - run: npm run lint && npm run typecheck && npm test -- --coverage
  e2e:
    needs: fast
    runs-on: ubuntu-latest
    strategy: { matrix: { shard: [1, 2, 3, 4] } }
    steps:
      - uses: actions/checkout@v4
      - run: npm ci && npx playwright install --with-deps
      - run: npx playwright test --shard=${{ matrix.shard }}/4
```

## Core moves
- Pyramid: many unit tests (seconds), fewer integration tests (minutes), few e2e journeys; push checks to the cheapest level that catches the bug.
- Order jobs fail-fast: lint and types, then unit, then integration and e2e only if earlier stages pass.
- PR feedback target: under 10 minutes; use caching (`cache: npm`, `actions/cache` for pip and NuGet) and sharding.
- Make checks required in branch protection so red builds cannot merge.
- Run expensive suites nightly or on main: full mutation, soak and load tests, full cross-browser matrix.
- Only run what changed in monorepos: `nx affected`, `turbo run test --filter=...[origin/main]`, or path filters.
- Upload artifacts on failure: test reports (JUnit XML), coverage, Playwright traces, screenshots.
- Set `concurrency` with `cancel-in-progress` to stop wasted runs on new pushes.

## Pitfalls
- Allowing merges on red 'because it is flaky'; quarantine the flaky test instead (qa-flaky-test-triage).
- Duplicating the same tests across several jobs.
- Caching `node_modules` across OS or Node versions; cache the package manager store keyed on the lockfile.
- Secrets available to PRs from forks; keep `pull_request` for untrusted code.

## Done when
- [ ] PR pipeline finishes in under 10 minutes at p50.
- [ ] Lint, types and tests are required checks.
- [ ] Nightly heavy suite exists and reports to the team.
- [ ] Failure artifacts are downloadable from every failed run.
