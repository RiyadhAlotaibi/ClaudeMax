---
id: qa-refactoring-safely
title: Refactoring Safely
category: quality
tags: [refactoring, legacy-code, characterization-tests, strangler]
summary: Change structure without changing behaviour: characterization tests, tiny commits, automated refactorings, parallel change and strangler fig.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Refactoring Safely

**Use when:** Cleaning up legacy or tangled code, splitting large files, renaming across a codebase, or replacing a module while it stays in production.

## Quick start
```python
# Characterization (golden master) test: lock current behaviour before touching legacy code
import json, pathlib
from legacy.invoice import render_invoice
CASES = json.loads(pathlib.Path("tests/golden/invoice_inputs.json").read_text(encoding="utf-8"))
def test_invoice_unchanged(snapshot):                 # pytest-snapshot / syrupy
    for case in CASES:
        snapshot.assert_match(render_invoice(**case), f"{case['id']}.txt")
```

## Core moves
- Tests first: if coverage is thin, add characterization tests that capture current output, even if it looks wrong.
- Separate refactoring commits from behaviour changes; reviewers can verify 'no behaviour change' quickly.
- Use IDE automated refactorings (rename, extract method, move, inline) over hand edits; they update all references.
- Take small steps and run tests after each; commit often so you can revert one step.
- Parallel change (expand, migrate, contract) for APIs and schemas: add new, move callers, remove old.
- Strangler fig for big rewrites: route one feature at a time to the new code behind a facade or feature flag.
- Use `git grep` and type checkers to find all usages before deleting; dynamic calls need a search for strings too.
- Measure the outcome: smaller functions, fewer dependencies, faster tests, not just 'cleaner'.

## Pitfalls
- Big-bang rewrites that freeze features for months.
- Mixing formatting changes into a refactor PR hides real changes; format in a separate commit.
- Refactoring without tests and relying on manual clicking.
- Changing public APIs used by other teams without a deprecation period.

## Done when
- [ ] Characterization or unit tests pass before and after each step.
- [ ] Refactor commits contain no behaviour changes.
- [ ] Old code paths are removed once migration is complete.
- [ ] The PR explains the motivation and the measured improvement.
