---
id: ai-multi-agent-orchestration
title: Multi-agent orchestration
category: ai-agents
tags: [multi-agent, planner, workers, verifier, orchestration]
summary: Run a planner, parallel workers and an independent verifier so big jobs finish faster without dropping quality.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Multi-agent orchestration

**Use when:** a job fans out (100 product pages, 30 files to migrate, research across 12 sources) and one context window would drown in reading.

## Quick start
```python
plan = planner(task)                    # returns [{"id": "p1", "goal": "...", "files": [...], "done_when": "..."}]
with ThreadPoolExecutor(max_workers=8) as ex:
    outs = list(ex.map(worker, plan))   # each worker: own prompt, narrow tools, compact output
report = verifier(task, plan, outs)     # fresh context, checks each done_when, returns pass/fail + reasons
retry = [p for p, v in zip(plan, report.items) if not v.passed]
```

## Core moves
- Planner writes self-contained work items: goal, inputs, constraints, a checkable `done_when`.
- Items must be independent. If B needs A's output, they are one item or two phases.
- Workers get only their item, minimal tools and a strict output schema. Cheaper model for reading-heavy work.
- Verifier runs in a fresh context with the original task and the evidence, not the workers' self-assessment.
- Retry failed items once with the verifier's reasons, then escalate to a human.
- Cap concurrency (6 to 10) to respect rate limits; back off on 429.
- On Managed Agents, multiagent workflows can host this pattern for you.

## Pitfalls
- Orchestrating when one agent would do. Measure: multi-agent costs more tokens.
- Workers editing shared files. Partition by file or merge in a final step.
- Verifier that sees worker reasoning and agrees by default. Show outputs and tests, not opinions.
- No ids on items, so results cannot be matched back to plan entries.

## Done when
- [ ] Every work item has an id and a checkable done condition.
- [ ] Verifier pass rate and retries are logged.
- [ ] Wall time beat a single agent on the same job.
- [ ] Final merge has no conflicting edits.
