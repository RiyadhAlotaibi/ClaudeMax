---
id: qa-debugging-method
title: Debugging Method: Reproduce, Isolate, Bisect
category: quality
tags: [debugging, git-bisect, root-cause, method]
summary: Find root causes systematically: reliable reproduction, shrinking the case, git bisect run to find the breaking commit, then fix with a test.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Debugging Method: Reproduce, Isolate, Bisect

**Use when:** A bug is reported, a test started failing, or behaviour changed and nobody knows why.

## Quick start
```bash
# Find the commit that broke it, automatically
git bisect start
git bisect bad HEAD
git bisect good v2.3.0                  # last known good tag or commit
git bisect run npm test -- cart.test.ts # exit 0 = good, 1-124 = bad, 125 = skip
git bisect log > bisect.log
git bisect reset
```
```bash
# A custom check script works too (exit 125 to skip commits that do not build)
cat > /tmp/check.sh <<'EOF'
npm ci --silent || exit 125
node scripts/repro.js | grep -q "total=115" && exit 0 || exit 1
EOF
git bisect run sh /tmp/check.sh
```

## Core moves
- Reproduce first: exact steps, data, version, environment; write them down. No reliable repro, no reliable fix.
- Turn the repro into an automated failing test or script as early as possible.
- Read the actual error and full stack trace; check logs around the same timestamp and request id.
- Isolate by halving: remove half the input, half the code path, half the config, and see which half keeps the bug.
- Change one thing at a time and keep notes of hypotheses and results.
- Bisect history with `git bisect run`; about log2(N) steps, so 1000 commits take about 10 runs.
- Compare working vs broken environments: `diff` of lockfiles, env vars, versions (`node -v`, `python -VV`, `dotnet --info`).
- Fix the root cause, keep the failing test as a regression test, and search for the same pattern elsewhere.

## Pitfalls
- Guess-and-patch without understanding: the bug moves instead of disappearing.
- Debugging in production data without a copy; reproduce locally or in staging.
- Bisect scripts that fail for unrelated reasons (build errors) mark wrong commits bad; use exit 125 to skip.
- Assuming the most recent change is the cause; verify with evidence.

## Done when
- [ ] Reproduction steps or a script are documented.
- [ ] The root cause is identified and explained in the PR.
- [ ] A regression test fails before and passes after the fix.
- [ ] Similar code paths were checked for the same bug.
