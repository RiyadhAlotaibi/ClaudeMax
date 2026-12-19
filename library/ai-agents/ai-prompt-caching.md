---
id: ai-prompt-caching
title: Prompt caching for Claude
category: ai-agents
tags: [claude, caching, cost, latency, cache_control]
summary: Cut input cost and latency by caching stable prompt prefixes, and find the silent invalidators that break hits.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Prompt caching for Claude

**Use when:** many requests share a long system prompt, tool list, catalog or document, or an agent loop resends growing history.

## Quick start
```python
resp = client.messages.create(
    model="claude-opus-5-5", max_tokens=4000,
    cache_control={"type": "ephemeral"},          # auto-cache the last cacheable block
    system=[{"type": "text", "text": CATALOG_AND_POLICY}],
    messages=history,
)
u = resp.usage
print(u.cache_creation_input_tokens, u.cache_read_input_tokens, u.input_tokens)
```

## Core moves
- Caching is a prefix match in render order: `tools` -> `system` -> `messages`. Any byte change invalidates everything after it.
- Stable first, volatile last: frozen system prompt and sorted tools, then per-request data after the last breakpoint.
- Max 4 explicit breakpoints. Put one on the system block, one on the last message for agent loops.
- Default TTL is 5 minutes; `{"type": "ephemeral", "ttl": "1h"}` for traffic that arrives in bursts.
- Minimum cacheable prefix is model dependent (512 to 4096 tokens). Shorter prefixes silently do not cache.
- Verify with `cache_read_input_tokens`. Target hit rate over 80 percent on repeat traffic.
- Pre-warm with a `max_tokens: 0` request before a known spike (a Ramadan sale launch).

## Pitfalls
- `datetime.now()` or a request ID inside the system prompt. Move it to the user turn.
- Tools built from an unsorted dict, so order changes between calls. Sort by name.
- Switching model or effort mid conversation. Caches are per model; a top-level effort change resets the message cache.
- Caching a 300-token prompt and wondering why reads stay at zero.

## Done when
- [ ] Repeat calls show `cache_read_input_tokens` > 0.
- [ ] No timestamps, UUIDs or shuffled JSON in the cached prefix.
- [ ] Cost per request dropped and is tracked on a dashboard.
- [ ] Hit rate is logged per route.
