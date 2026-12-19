---
id: ai-llm-observability
title: LLM observability and tracing
category: ai-agents
tags: [observability, tracing, logging, opentelemetry, monitoring]
summary: Trace every LLM call and tool step with ids, tokens, latency, cost and outcome so you can debug agents and catch regressions.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# LLM observability and tracing

**Use when:** an AI feature is in production and you cannot answer "why did it say that?", "what did that cost?" or "when did quality drop?".

## Quick start
```python
import time, json, logging, uuid
log = logging.getLogger("llm")

def traced_call(route, user_id, **kw):
    t0, trace_id = time.perf_counter(), str(uuid.uuid4())
    r = client.messages.create(**kw)
    log.info(json.dumps({
        "trace_id": trace_id, "route": route, "user": hash_id(user_id),
        "model": kw["model"], "prompt_version": PROMPT_VERSION,
        "in": r.usage.input_tokens, "out": r.usage.output_tokens,
        "cache_read": r.usage.cache_read_input_tokens,
        "stop": r.stop_reason, "ms": int((time.perf_counter() - t0) * 1000),
        "request_id": r._request_id}))
    return r
```

## Core moves
- Log per call: trace id, route, model, prompt version, tokens, cache reads, stop reason, latency, request id.
- For agents, one trace per task with a span per model call and per tool call.
- OpenTelemetry spans let you send traces to the backend you already use (Grafana, Datadog, Honeycomb).
- Store full prompts and outputs only where policy allows, with PII redacted and a retention limit.
- Attach user feedback (thumbs, edits, reopen) to the trace id.
- Alerts: error rate, refusal rate, p95 latency, cost per hour, cache hit rate drop.
- Sample 1 to 5 percent of traces weekly for human review.

## Pitfalls
- Logging raw phone numbers and addresses into a third-party tool.
- No prompt version in logs, so you cannot tie a regression to a change.
- Only logging errors; quality problems happen on 200 OK responses.
- Dashboards nobody looks at. Put the 3 key numbers in a weekly message.

## Done when
- [ ] Every call carries trace id, prompt version and usage.
- [ ] Agent traces show each tool step.
- [ ] PII redaction and retention configured.
- [ ] Alerts fire on cost, latency and refusal spikes.
