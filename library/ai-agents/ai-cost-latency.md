---
id: ai-cost-latency
title: Cost and latency control
category: ai-agents
tags: [cost, latency, tokens, effort, batching, caching]
summary: Cut LLM spend and wait time with caching, effort tuning, right-sized models, batching, streaming and token hygiene.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Cost and latency control

**Use when:** the bill grows faster than usage, or users complain the bot is slow.

## Quick start
```python
def cost_usd(u, in_rate=4.0, out_rate=20.0, cache_read=0.20):    # per 1M tokens, Opus 5.5
    return (u.input_tokens * in_rate + u.output_tokens * out_rate
            + (u.cache_read_input_tokens or 0) * cache_read) / 1e6
log.info("route=%s cost=%.5f ttft_ms=%d", route, cost_usd(r.usage), ttft)
```

## Core moves
- Measure first: cost per completed task and p50/p95 latency per route. Guessing wastes weeks.
- Free wins in order: prompt caching, trim inputs (send relevant chunks not whole docs), cap output length, batch offline work.
- Message Batches cost 50 percent less for anything that can wait (nightly product copy, review tagging).
- Effort per route: `low` for classification and chat, `high` for agents. Re-measure quality after each change.
- Before building a cheap-model cascade, test the main model at lower effort; one model keeps one cache.
- Stream to cut perceived latency; time to first token is what users feel.
- Fast mode on Opus 5.5 (`speed="fast"`, 2x price) only for latency-critical paths.
- Shorter outputs: ask for JSON fields, not essays; set realistic `max_tokens`.

## Pitfalls
- Re-sending a 30K-token catalog every call with no cache breakpoint.
- Downgrading the model and then paying for retries and human fixes.
- Optimizing tokens on a route that is 2 percent of the bill. Sort routes by spend.
- Counting tokens with the wrong tokenizer. Use the API `count_tokens` endpoint.

## Done when
- [ ] Dashboard shows cost and latency per route.
- [ ] Cache hit rate above 80 percent on repeated prefixes.
- [ ] Offline jobs run through batches.
- [ ] Each saving was checked against the eval set.
