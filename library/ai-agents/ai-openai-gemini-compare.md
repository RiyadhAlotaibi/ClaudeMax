---
id: ai-openai-gemini-compare
title: OpenAI and Gemini APIs side by side
category: ai-agents
tags: [openai, gemini, claude, multi-provider, portability]
summary: Map Claude, OpenAI and Gemini API concepts side by side so you can port code or run a fair multi-provider comparison.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# OpenAI and Gemini APIs side by side

**Use when:** a client already uses another provider, you need a fallback provider, or you are benchmarking models on your own eval set.

## Quick start: Concept map
| Concept | Claude (anthropic) | OpenAI (openai) | Gemini (google-genai) |
| --- | --- | --- | --- |
| Call | `client.messages.create` | `client.responses.create` | `client.models.generate_content` |
| System text | `system=` | `instructions=` | `config.system_instruction` |
| Tools | `tools=[{name, input_schema}]` | `tools=[{type:"function"}]` | `config.tools` function declarations |
| JSON output | `output_config.format` / `messages.parse` | `text.format` json_schema | `response_schema` + `response_mime_type` |
| Streaming | `messages.stream` | `stream=True` | `generate_content_stream` |
| Caching | `cache_control` prefix | automatic prefix caching | context caching API |

## Recipe
```python
class LLM(Protocol):
    def complete(self, system: str, user: str, schema: dict | None) -> str: ...
# One adapter per provider; app code only sees LLM.complete().
```

## Core moves
- Keep prompts, schemas and evals provider-neutral; put provider quirks inside adapters.
- Verify current SDK method names in each provider's docs before writing; they change often.
- Compare on your own golden set with the same grader, and record cost and latency per provider.
- Tool schemas are all JSON Schema, but supported keywords differ. Stick to type, properties, required, enum.
- Normalize stop reasons into your own enum (done, length, tool, refused).
- Keep keys separate per provider in your secret store.

## Pitfalls
- Translating a prompt word for word. Each model responds to different emphasis; re-tune on the eval.
- Assuming identical token counts. Tokenizers differ by 10 to 35 percent.
- OpenAI-compatible shims pointed at Claude; you lose Claude features like caching control and thinking.
- Comparing a tuned prompt on one model against an untuned one on another.

## Done when
- [ ] App code depends on one interface, not on vendor SDKs.
- [ ] Each adapter passes the same contract tests.
- [ ] A comparison table lists score, cost and p95 per provider.
- [ ] Fallback switching is tested.
