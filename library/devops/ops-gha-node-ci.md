---
id: ops-gha-node-ci
title: GitHub Actions CI for Node.js
category: devops
tags: [github-actions, ci, node, npm, pnpm, testing, lint]
summary: A fast Node.js CI workflow with npm cache, lint, typecheck, tests and build on every push and pull request.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# GitHub Actions CI for Node.js

**Use when:** a JavaScript or TypeScript repo needs checks on every pull request before merge.

## Quick start
```yaml
# .github/workflows/ci.yml
name: CI
on:
  push: { branches: [main] }
  pull_request:
concurrency: { group: ci-${{ github.ref }}, cancel-in-progress: true }
permissions: { contents: read }
jobs:
  test:
    runs-on: ubuntu-latest
    timeout-minutes: 15
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version-file: .nvmrc, cache: npm }
      - run: npm ci
      - run: npm run lint --if-present
      - run: npm run typecheck --if-present
      - run: npm test -- --ci
      - run: npm run build
```

## Core moves
- `npm ci`, never `npm install`, in CI: it is faster and fails on lockfile drift.
- Pin Node with `.nvmrc` (for example `22`) and read it via `node-version-file`.
- For pnpm add `- uses: pnpm/action-setup@v4` before setup-node and use `cache: pnpm`.
- `concurrency` with `cancel-in-progress` stops stale runs and saves minutes.
- Set `permissions: contents: read` at the top; grant more only per job.
- Upload test reports or coverage with `actions/upload-artifact@v4` when a job fails.
- Keep the whole run under 5 minutes; split slow e2e tests into a separate job.

## Pitfalls
- Tests that pass locally but fail in CI due to timezone: set `TZ: UTC` in `env`.
- `npm ci` fails with "lockfile out of sync": run `npm install` locally and commit `package-lock.json`.
- Forks cannot read secrets on `pull_request`; do not make tests depend on them.
- Using `@main` for third-party actions: pin to a tag or a full SHA.

## Done when
- [ ] Workflow runs on push to main and on every pull request.
- [ ] Lint, typecheck, test and build steps all run and pass.
- [ ] Cache hits on the second run (check the setup-node log).
- [ ] The check is required in branch protection.
