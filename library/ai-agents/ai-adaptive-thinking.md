---
id: ai-adaptive-thinking
title: Extended and adaptive thinking
category: ai-agents
tags: [claude, thinking, reasoning, effort, adaptive]
summary: Control how hard Claude thinks with adaptive thinking and the effort setting, and stream or hide reasoning correctly.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Extended and adaptive thinking

**Use when:** tasks need multi-step reasoning (planning a migration, debugging, pricing math) or you need to trade quality against cost and speed.

## Quick start
```python
resp = client.messages.create(
    model="claude-opus-5-5",
    max_tokens=32000,
    thinking={"type": "adaptive", "display": "summarized"},
    output_config={"effort": "high"},       # low | medium | high | xhigh | max
    messages=[{"role": "user", "content": "Plan a zero-downtime move from MySQL to Postgres for a Salla-connected store."}],
)
for b in resp.content:
    if b.type == "thinking": print("[summary]", b.thinking[:300])
    if b.type == "text": print(b.text)
```

## Core moves
- Current models use `thinking: {type: "adaptive"}`; the model decides how much to think. `budget_tokens` is rejected (400) on Opus 5.5.
- Effort is the main dial. Opus 5.5 defaults to `medium`, so set it explicitly.
- Rule of thumb: `low` for chat, classification and subagents; `high` for coding and agents; `xhigh` or `max` only when measured gains justify it.
- Thinking is always on for Opus 5.5; to make it cheaper, lower effort rather than trying to disable it.
- `display: "summarized"` returns readable summaries; the default `omitted` returns empty thinking text (looks like a pause in a UI).
- Pass thinking blocks back unchanged in multi-turn and tool loops. Do not edit earlier history.
- Judge cost per completed task, not per request. Lower effort that needs retries is not cheaper.

## Pitfalls
- Copying old code with `{"type": "enabled", "budget_tokens": 8000}`. It returns 400 on current models.
- Changing top-level effort mid conversation; it resets the message cache.
- Showing raw "thinking" to end users as if it were the answer.
- Writing "think step by step" walls in the prompt. Adaptive thinking already does it.

## Done when
- [ ] Effort is set per route and justified by an eval, not by feel.
- [ ] Thinking blocks are preserved in history.
- [ ] UI shows progress (summaries or a spinner) during long thinking.
- [ ] No `budget_tokens` left in code for current models.
