---
id: report-test-results
title: Test Results Report
category: reports
tags: [testing, junit, pytest, playwright, coverage, ci]
summary: Parse JUnit XML and coverage output into a clear test results report with pass rate, failures, flaky tests and coverage deltas.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Test Results Report

**Use when:** a release, PR or QA cycle needs a readable summary of automated and manual test results.

## Quick start
Produce machine-readable results first:
```bash
pytest --junitxml=results/pytest.xml --cov=app --cov-report=json:results/coverage.json
npx playwright test --reporter=junit > results/e2e.xml
npx vitest run --reporter=junit --outputFile=results/unit.xml
```
Summarise any JUnit XML:
```python
import glob, json, xml.etree.ElementTree as ET
tot = {"tests": 0, "failures": 0, "errors": 0, "skipped": 0, "time": 0.0}; failed = []
for f in glob.glob("results/*.xml"):
    root = ET.parse(f).getroot()
    for s in root.iter("testsuite"):
        for k in ("tests", "failures", "errors", "skipped"): tot[k] += int(s.get(k, 0))
        tot["time"] += float(s.get("time", 0))
    for case in root.iter("testcase"):
        bad = case.find("failure") if case.find("failure") is not None else case.find("error")
        if bad is not None:
            failed.append({"suite": f, "name": f'{case.get("classname")}::{case.get("name")}',
                           "msg": (bad.get("message") or "")[:160]})
run = tot["tests"] - tot["skipped"]
pass_rate = (run - tot["failures"] - tot["errors"]) / run * 100 if run else 0
cov = json.load(open("results/coverage.json"))["totals"]["percent_covered"]
print(f"{pass_rate:.1f}% pass, {len(failed)} failed, coverage {cov:.1f}%")
```

## Core moves
- Headline: pass rate, failed count, coverage, duration, and the release verdict (Go / No go).
- Gate rules: 100% of critical-path tests pass, overall pass rate at least 98%, coverage not lower than the previous release by more than 1 point.
- Group failures by cause (product bug, test bug, environment), not by file.
- Flaky tests: anything that failed then passed on retry. List separately with a ticket each.
- Show trend over the last 5 runs: pass rate and duration.
- Manual test results go in the same table with tester and date.
- Link each failure to the CI log or trace (`npx playwright show-trace trace.zip`).

## Pitfalls
- Skipped tests counted as passed. Report skipped separately and explain each.
- Coverage as a goal by itself. Report which critical modules are below 70%, not just the global number.
- Retrying until green hides real bugs. Cap retries at 2 and report every retry.

## Done when
- [ ] Verdict and pass rate stated in the first line.
- [ ] Every failure has a cause category and an owner.
- [ ] Flaky and skipped tests are listed separately.
- [ ] Coverage compared with the previous run.
