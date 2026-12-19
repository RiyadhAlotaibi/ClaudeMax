---
id: ai-agent-loops
title: Agent loops and stopping rules
category: ai-agents
tags: [agents, loop, stop-conditions, budgets, tool-use]
summary: Design an agent loop that finishes: clear goal, tool budget, progress checks, stop reasons, and safe failure modes.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Agent loops and stopping rules

**Use when:** you are building an agent that calls tools over many turns and must not loop forever, burn budget or stop too early.

## Quick start
```python
MAX_TURNS, MAX_COST_SAR = 25, 5.0
messages = [{"role": "user", "content": task}]
for turn in range(MAX_TURNS):
    r = client.messages.create(model="claude-opus-5-5", max_tokens=16000,
                               tools=TOOLS, messages=messages)
    messages.append({"role": "assistant", "content": r.content})
    spent += cost(r.usage)
    if r.stop_reason in ("end_turn", "refusal"): break
    if r.stop_reason == "max_tokens": messages.append({"role": "user", "content": "Continue."}); continue
    if r.stop_reason == "pause_turn": continue
    results = [run_tool(b) for b in r.content if b.type == "tool_use"]
    messages.append({"role": "user", "content": results})
    if spent > MAX_COST_SAR: log("budget hit"); break
else:
    log("turn cap hit")
```

## Core moves
- Define done in the task: "Stop when all tests pass and you have listed changed files."
- Hard caps in code: turns, wall time, money. The prompt alone is not a stop rule.
- Task budgets (`output_config.task_budget`, beta) let the model pace itself before the cap.
- Detect no-progress: same tool with the same args 3 times in a row means break and report.
- Return tool errors as `is_error` results so the model can adapt instead of crashing the loop.
- End with a final report: what was done, what failed, what needs a human.
- Persist state (messages, files) so a crashed run can resume.

## Pitfalls
- `while True` with no cap. One bad tool response becomes a 200-turn bill.
- Stopping on the first `end_turn` when the model asked a question. Route questions to the user.
- Tool results so large the context fills by turn 8. Truncate and summarize.
- Not handling `pause_turn` from server tools.

## Done when
- [ ] Turn, time and cost caps exist in code.
- [ ] Loop detection breaks repeated identical calls.
- [ ] Every run ends with a structured report.
- [ ] A forced tool failure is handled gracefully in tests.
