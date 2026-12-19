---
id: ai-structured-outputs
title: Structured outputs with JSON schema
category: ai-agents
tags: [claude, json, schema, pydantic, zod, structured-outputs]
summary: Get guaranteed schema-valid JSON from Claude with output_config.format, Pydantic or Zod, without prefill hacks or regex.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Structured outputs with JSON schema

**Use when:** code consumes the answer: classifying tickets, extracting invoice fields, scoring ideas, filling a database row.

## Quick start
```python
from pydantic import BaseModel
from typing import Literal

class Ticket(BaseModel):
    intent: Literal["where_is_order", "return", "product_question", "complaint", "other"]
    order_id: str | None
    language: Literal["ar", "en"]
    urgency: int            # 1-5

resp = client.messages.parse(
    model="claude-opus-5-5", max_tokens=1000,
    messages=[{"role": "user", "content": "ابي ارجع العطر طلب RS-2201 وصلني مكسور"}],
    output_format=Ticket,
)
t = resp.parsed_output      # validated Ticket instance
```

## Core moves
- `client.messages.parse(..., output_format=Model)` validates for you. Raw form: `output_config={"format": {"type": "json_schema", "schema": {...}}}`.
- The old `output_format` parameter on `messages.create` is deprecated; use `output_config`.
- Use `Literal` / `enum` for categories so values never drift ("Return" vs "return").
- Use `str | None` for fields that may be absent instead of letting the model invent values.
- For tool arguments, use `strict: true` on the tool instead; same guarantee.
- Keep schemas flat and small. Deep nesting raises latency and errors.
- Add a `reason` string field before the decision field when you want the model to justify a label.

## Pitfalls
- Prefilling `{` to force JSON. Prefill returns 400 on current models.
- Citations plus `output_config.format` in the same call returns 400. Pick one.
- Trusting values just because the shape is valid. A valid `order_id` can still be wrong; check it in your DB.
- Regex-parsing free text "as JSON". Use the schema feature.

## Done when
- [ ] Every response parses without try/except fallbacks.
- [ ] Enum fields cover all real cases plus `other`.
- [ ] 50 sample inputs produce correct labels at a measured accuracy.
- [ ] Business rules re-check critical fields after parsing.
