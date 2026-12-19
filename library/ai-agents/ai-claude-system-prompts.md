---
id: ai-claude-system-prompts
title: System prompts that hold
category: ai-agents
tags: [claude, system-prompt, persona, instructions, prompting]
summary: Write system prompts that set role, context, rules and output shape, and keep them stable so they cache and stay testable.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# System prompts that hold

**Use when:** a bot or agent needs a stable identity, scope and output format across thousands of calls, for example a store assistant for RiyadhShop.

## Quick start
```python
SYSTEM = """You are the support assistant for RiyadhShop, an online perfume and oud store in Riyadh.

<context>
Shipping: 1-3 days inside Riyadh, 3-5 days to other Saudi cities. Free over 199 SAR.
Returns: 7 days, unopened items only.
</context>

<rules>
- Reply in the customer's language and dialect (Najdi Arabic is fine).
- If you do not know an order status, say so and offer to connect a human.
- Never promise discounts. Refer price questions to the current site.
</rules>

<format>Two to four short sentences. No markdown tables.</format>"""

client.messages.create(model="claude-opus-5-5", max_tokens=2000,
    system=[{"type": "text", "text": SYSTEM, "cache_control": {"type": "ephemeral"}}],
    messages=[{"role": "user", "content": "وين طلبي؟"}])
```

## Core moves
- Order: role, context the model cannot guess, rules with the reason behind them, output format, examples.
- Explain why a rule exists ("customers read on phones, so keep it short"). Reasons generalize better than CAPS.
- Wrap long reference material in XML tags (`<policy>`, `<catalog>`) so the model can cite and separate it.
- Keep the system prompt byte-stable: no timestamps or user IDs in it, so prompt caching works.
- Put per-request data (today's date, cart contents) in the user turn, after the cached prefix.
- For mid-conversation operator changes, append a `{"role": "system"}` message to `messages` instead of editing the top-level system.
- Version the prompt in git (`prompts/support.v3.md`) and run your eval set on every change.

## Pitfalls
- Walls of "NEVER" and "MUST" make current models rigid and over-cautious. State the goal calmly.
- Contradictory rules ("be brief" plus "explain fully"). Pick one and say when each applies.
- Stuffing the whole FAQ in. Retrieve the relevant chunk instead (see `ai-rag-pipeline`).
- Claiming the bot is a human. Disclose it is an AI assistant.

## Done when
- [ ] Prompt lives in a versioned file, not inline in five places.
- [ ] `usage.cache_read_input_tokens` is above zero on repeat calls.
- [ ] 20 golden questions pass after the latest edit.
- [ ] Output format matches the UI (length, language, no stray markdown).
