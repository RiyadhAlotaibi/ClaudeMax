---
id: qa-flaky-test-triage
title: Flaky Test Triage
category: quality
tags: [flaky-tests, ci, reliability, quarantine]
summary: Detect, quarantine and fix flaky tests by rerunning to measure flake rate and tracing the usual causes: time, order, async and shared state.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Flaky Test Triage

**Use when:** A test passes and fails without code changes, CI needs reruns to go green, or the team has started ignoring red builds.

## Quick start
```bash
# Measure: run one test many times
npx vitest run src/cart.test.ts --repeat 50          # Vitest 3+, or loop:
for i in $(seq 1 50); do npx jest cart.test.ts --silent || echo "FAIL $i"; done
pytest tests/test_cart.py --count 50 -p no:randomly   # pytest-repeat
npx playwright test cart.spec.ts --repeat-each 30 --workers 4
go test -run TestCart -count 100 -race ./cart
# Order dependence
pytest -p randomly --randomly-seed=12345      # rerun with the failing seed
```

## Core moves
- Quantify first: rerun 30 to 100 times; a 2 percent flake still fails a 50-test PR pipeline often.
- Quarantine fast: tag (`@flaky`, `test.fixme`, `[Trait("Category","Quarantine")]`) and run separately so main stays trusted, with a ticket and owner.
- Time causes: real clocks, time zones (`TZ=Asia/Riyadh` vs UTC), date boundaries; fix with fake timers and injected clocks.
- Order causes: shared DB rows, globals, module caches; prove with random order and fixed seeds.
- Async causes: missing `await`, fixed sleeps, races with background jobs; wait on conditions, not durations.
- Environment causes: ports in use, CPU-starved CI, network calls to real services; use ephemeral ports and stubs.
- Collect artifacts on failure: logs, Playwright traces, screenshots, the random seed.
- Track flake rate per test over time (CI analytics, Playwright report, BuildPulse) and fix the top offenders weekly.

## Pitfalls
- Global retries hide new flakes; allow retries only with reporting of flaky passes.
- Raising timeouts treats the symptom and slows the suite.
- Deleting the test without understanding it may remove the only check for a real race bug.
- Quarantine without an owner becomes a graveyard.

## Done when
- [ ] The flaky test passes 100 out of 100 reruns after the fix.
- [ ] Root cause is written in the PR description.
- [ ] Quarantine list is empty or every entry has an owner and date.
- [ ] CI reports flaky passes separately from clean passes.
