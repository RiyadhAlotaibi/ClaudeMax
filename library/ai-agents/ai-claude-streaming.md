---
id: ai-claude-streaming
title: Streaming Claude responses
category: ai-agents
tags: [claude, streaming, sse, chat-ui, latency]
summary: Stream Claude tokens to a terminal, web UI or WhatsApp typing indicator, and still get the final message for logging.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Streaming Claude responses

**Use when:** users wait on long answers, outputs are large (over 16K tokens) or you want time to first token under one second in a chat UI.

## Quick start
```python
with client.messages.stream(
    model="claude-opus-5-5",
    max_tokens=64000,
    messages=[{"role": "user", "content": "Write a full product page for Oud Al Malaki."}],
) as stream:
    for text in stream.text_stream:
        print(text, end="", flush=True)
    final = stream.get_final_message()
print("\n", final.stop_reason, final.usage.output_tokens)
```
```ts
const stream = client.messages.stream({ model: "claude-opus-5-5", max_tokens: 64000,
  messages: [{ role: "user", content: "..." }] });
stream.on("text", (t) => res.write(t));
const final = await stream.finalMessage();
```

## Core moves
- Default to streaming for any request with long input, long output or high `max_tokens`. It avoids HTTP timeouts.
- Use `get_final_message()` / `finalMessage()` when you only need the full result. Do not rebuild it from events by hand.
- Forward tokens to the browser with Server-Sent Events: `Content-Type: text/event-stream`, flush each chunk.
- Thinking blocks stream with empty text by default. Set `thinking={"type": "adaptive", "display": "summarized"}` if you show reasoning.
- With client tools in a stream, set `eager_input_streaming: true` on each tool and validate the parsed input before running it.
- Measure time to first token and tokens per second per route, log both.

## Pitfalls
- Nginx or a proxy buffering the SSE response. Set `X-Accel-Buffering: no` and disable gzip on that route.
- Treating a dropped connection as success. Check `final.stop_reason` before saving.
- Rendering partial markdown that breaks layout. Render as plain text while streaming, format on completion.
- Raising `max_tokens` to 128K without streaming. The SDK will refuse or time out.

## Done when
- [ ] First token shows in under 1.5 s for a short prompt.
- [ ] Final message and usage are logged after each stream.
- [ ] Proxy buffering is off and verified with `curl -N`.
- [ ] A cancelled request closes the upstream stream.
