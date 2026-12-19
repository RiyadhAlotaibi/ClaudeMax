---
id: ai-message-batches
title: Message Batches for bulk jobs
category: ai-agents
tags: [claude, batches, bulk, cost, async]
summary: Run thousands of Claude requests asynchronously at half price with the Message Batches API, and collect results by custom_id.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Message Batches for bulk jobs

**Use when:** work can wait minutes to hours: writing 2,000 product descriptions, tagging a year of reviews, translating a catalog.

## Quick start
```python
from anthropic.types.message_create_params import MessageCreateParamsNonStreaming
from anthropic.types.messages.batch_create_params import Request
import time

reqs = [Request(custom_id=f"sku-{p.sku}", params=MessageCreateParamsNonStreaming(
            model="claude-opus-5-5", max_tokens=1500,
            system=[{"type": "text", "text": STYLE_GUIDE, "cache_control": {"type": "ephemeral"}}],
            messages=[{"role": "user", "content": p.to_prompt()}]))
        for p in products]
batch = client.messages.batches.create(requests=reqs)
while client.messages.batches.retrieve(batch.id).processing_status != "ended":
    time.sleep(60)
for res in client.messages.batches.results(batch.id):
    if res.result.type == "succeeded":
        save(res.custom_id, res.result.message.content[0].text)
    else:
        retry_later(res.custom_id, res.result.type)
```

## Core moves
- 50 percent cheaper than live calls; most batches finish well within 24 hours.
- Results come back in any order. Key everything by `custom_id`, never by position.
- Combine with prompt caching: same system prompt on every request.
- Handle `errored`, `canceled` and `expired` results with a retry list.
- Validate a 20-item sample live before submitting 5,000.
- Store the batch id; you can fetch results later even after a crash.

## Pitfalls
- Using batches for user-facing requests; latency is not guaranteed.
- Non-unique `custom_id` values making results unmatchable.
- Prompt bugs multiplied by 5,000. Always pilot first.
- Forgetting batches do not support server-side fallbacks; plan retries yourself.

## Done when
- [ ] Pilot of 20 items reviewed before the full run.
- [ ] Every result saved by `custom_id`.
- [ ] Failures retried or reported.
- [ ] Cost compared with the live-call estimate.
