---
id: ai-claude-messages-api
title: Claude Messages API basics
category: ai-agents
tags: [claude, anthropic, sdk, messages, python, typescript]
summary: Call Claude from Python or TypeScript with the Messages API, handle roles, stop reasons, errors and multi-turn history.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Claude Messages API basics

**Use when:** you are wiring Claude into a script, backend or bot for the first time, or debugging a raw `messages.create` call.

## Quick start
```bash
pip install anthropic            # (ask first)
npm i @anthropic-ai/sdk          # (ask first)
ant auth login                   # browser sign-in, or set ANTHROPIC_API_KEY
```
```python
import anthropic
client = anthropic.Anthropic()   # picks up ant login or ANTHROPIC_API_KEY
msg = client.messages.create(
    model="claude-opus-5-5",
    max_tokens=16000,
    messages=[{"role": "user", "content": "Summarize this order note in Arabic: ..."}],
)
if msg.stop_reason == "refusal":
    print("declined:", msg.stop_details)
else:
    print("".join(b.text for b in msg.content if b.type == "text"))
print(msg.usage.input_tokens, msg.usage.output_tokens)
```

## Core moves
- Everything goes through one endpoint, `POST /v1/messages`. Tools, JSON output and thinking are parameters, not separate APIs.
- Default model `claude-opus-5-5`. Use exact IDs from the model table, never add date suffixes.
- Conversation state is yours: append the full `msg.content` as the assistant turn, then the next user turn.
- `max_tokens` around 16000 for non-streaming calls; stream anything longer (see `ai-claude-streaming`).
- Always branch on `stop_reason`: `end_turn`, `max_tokens`, `tool_use`, `pause_turn`, `refusal`.
- Images and PDFs go in user content as `image` or `document` blocks, placed before the text block.
- Let the SDK retry (default 2 retries). Catch specific errors first: `RateLimitError`, then `APIStatusError`, then `APIConnectionError`.

## Pitfalls
- Assistant prefill (ending `messages` with an assistant turn) returns 400 on current models. Use structured outputs or instructions instead.
- Appending only the text string drops tool_use and thinking blocks. Append the whole content list.
- Hardcoding a key in source. Keep it in env or `ant auth login`, never in git.
- Reading `msg.content[0].text` blindly. The first block can be `thinking` or `tool_use`.
- Low `max_tokens` cuts answers mid sentence. Check for `stop_reason == "max_tokens"`.

## Done when
- [ ] A test call returns text and logs `usage` token counts.
- [ ] `stop_reason` is handled for refusal, max_tokens and tool_use.
- [ ] Credentials come from env or `ant auth`, not source.
- [ ] Multi-turn history appends full content blocks.
