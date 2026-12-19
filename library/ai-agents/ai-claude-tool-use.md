---
id: ai-claude-tool-use
title: Claude tool use
category: ai-agents
tags: [claude, tools, function-calling, agents, json-schema]
summary: Give Claude typed tools, run the tool loop safely, return results and errors, and handle parallel calls.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Claude tool use

**Use when:** Claude must look things up or act (check order status, query stock, create a ticket) instead of only writing text.

## Quick start
```python
from anthropic import beta_tool

@beta_tool
def order_status(order_id: str) -> str:
    """Return the shipping status of a RiyadhShop order.

    Args:
        order_id: Order number like RS-10422.
    """
    return db.lookup(order_id)          # your code

runner = client.beta.messages.tool_runner(
    model="claude-opus-5-5", max_tokens=16000,
    tools=[order_status],
    messages=[{"role": "user", "content": "Where is RS-10422?"}],
)
for message in runner:
    print(message.content)
```

## Core moves
- Tool runner (`@beta_tool` + `tool_runner`) for simple loops. Manual loop when you need human approval before a call.
- Manual loop: while `stop_reason == "tool_use"`, run every `tool_use` block, send all `tool_result` blocks back in ONE user message.
- Description is the contract: what it does, when to use it, argument formats, one example. 3 to 4 sentences.
- Add `strict: true` with `additionalProperties: false` so inputs always match the schema.
- Failed tool? Return `{"type": "tool_result", "tool_use_id": id, "content": "Order not found", "is_error": True}`. Never drop it.
- Keep tool count small (under 20). For large catalogs use tool search with `defer_loading: true`.
- `tool_choice` `any` or `tool` returns 400 on Claude Opus 5.5. Use `auto` plus a clear instruction, or structured outputs.

## Pitfalls
- Splitting parallel tool results across several messages teaches the model to stop calling in parallel.
- Matching on raw JSON strings. Parse with `json.loads`, escaping can vary.
- Write tools with no confirmation (refund, delete). Gate them in code, not in the prompt.
- Returning 50 KB of raw JSON. Trim to the fields the model needs.

## Done when
- [ ] Each tool has a schema, description and a unit test.
- [ ] Errors come back as `is_error` results and the model recovers.
- [ ] Destructive tools require explicit user approval in code.
- [ ] A loop cap (for example 15 turns) stops runaway calls.
