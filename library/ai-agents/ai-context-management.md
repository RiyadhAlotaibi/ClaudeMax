---
id: ai-context-management
title: Context windows and token budgets
category: ai-agents
tags: [context, tokens, compaction, context-editing, long-documents]
summary: Fit long documents and long agent runs into the context window with token counting, trimming, context editing and compaction.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Context windows and token budgets

**Use when:** inputs are huge (a 400-page PDF, a big repo, months of chat) or an agent's history grows until quality or cost suffers.

## Quick start
```python
n = client.messages.count_tokens(model="claude-opus-5-5",
        messages=[{"role": "user", "content": big_text}]).input_tokens
print(n)   # count before you send; never guess with another tokenizer

r = client.beta.messages.create(
    model="claude-opus-5-5", max_tokens=8000,
    betas=["context-management-2025-06-27"],
    context_management={"edits": [{"type": "clear_tool_uses_20250919"}]},
    tools=TOOLS, messages=history)
```

## Core moves
- Current Opus and Sonnet have a 1M-token window, but more context is not free: cost and distraction grow with it.
- Send what the task needs: retrieve sections instead of whole manuals.
- Put long documents first and the question last.
- Context editing clears old tool results; compaction (beta `compact-2026-01-12`) summarizes old history. Different tools for different problems.
- With compaction, append the full `response.content` each turn so compaction blocks survive.
- Truncate tool outputs at the source (first 200 rows, error lines only) with a note saying so.
- For multi-session work, write progress to a notes file and start fresh with it.

## Pitfalls
- Silently truncating user documents. If it does not fit, tell the user and agree on chunking.
- Using tiktoken to count Claude tokens. Counts differ; use `count_tokens`.
- Editing early history in a cached conversation, which resets the cache.
- Keeping every 50 KB tool result for the whole run.

## Done when
- [ ] Token counts logged per request for large inputs.
- [ ] Tool outputs are trimmed with explicit notes.
- [ ] Long runs use context editing or compaction and stay under budget.
- [ ] No silent truncation anywhere.
