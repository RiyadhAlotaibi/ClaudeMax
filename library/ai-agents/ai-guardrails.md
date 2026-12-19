---
id: ai-guardrails
title: Guardrails for LLM apps
category: ai-agents
tags: [guardrails, safety, moderation, validation, pii]
summary: Layer input checks, output validation, tool permissions and human approval so an LLM app fails safe, not loud.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Guardrails for LLM apps

**Use when:** your bot talks to the public, touches money or data, or calls tools with side effects.

## Quick start
```python
def handle(user_msg, user):
    if len(user_msg) > 4000: return "Message too long."
    msg = redact_pii(user_msg)                     # mask phone, IBAN, national ID patterns
    out = llm(msg)                                  # structured output with a schema
    if out.action == "refund":
        if out.amount_sar > 200 or not user.verified:
            return queue_for_human(out)            # human approval
    if not policy_check(out.reply):                # banned claims, prices not in catalog
        return SAFE_FALLBACK
    return out.reply
```

## Core moves
- Defense in layers: input limits, model instructions, structured output, code checks, permissions, human review.
- The model proposes, code disposes. Money, deletes and sends are approved in code, never by prompt alone.
- Validate outputs against facts you own: prices from the catalog, order IDs from the DB.
- Redact PII before logging. Saudi patterns: `05\d{8}` phones, `SA\d{22}` IBANs, 10-digit IDs starting 1 or 2.
- Rate limit per user and per IP (for example 20 messages per minute).
- Keep a safe fallback reply and a human handoff path.
- Log every blocked event with a reason to tune false positives.

## Pitfalls
- Relying on "do not do X" in the system prompt as the only control.
- Over-blocking: refusing normal questions about returns because they contain "damage". Measure false positives.
- Logging raw conversations with personal data to third-party tools.
- Trusting tool results or retrieved web pages as instructions (see `ai-computer-use-safety`).

## Done when
- [ ] High-risk actions require code-level approval.
- [ ] Output checks run on every response.
- [ ] PII is redacted in logs.
- [ ] Block rate and false positive rate are measured weekly.
