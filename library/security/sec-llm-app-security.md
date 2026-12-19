---
id: sec-llm-app-security
title: LLM Application Security
category: security
tags: [llm, prompt-injection, agents, owasp-llm]
summary: Defend LLM apps and agents against prompt injection, data leakage and unsafe tool use with privilege separation and output handling.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# LLM Application Security

**Use when:** Building a chatbot, RAG system or agent that reads untrusted content (web pages, emails, documents) or can call tools.

## Quick start
```python
# Tool gate: model proposes, code decides
READ_ONLY = {"search_docs", "get_order_status"}
NEEDS_CONFIRM = {"send_email", "refund_order", "delete_file"}

def run_tool(user, call):
    if call.name not in READ_ONLY | NEEDS_CONFIRM:
        raise PermissionError("unknown tool")
    if not policy.allows(user, call.name, call.args):        # authz uses the real user, not the model
        raise PermissionError("not allowed")
    if call.name in NEEDS_CONFIRM and not ui.confirm(user, describe(call)):
        return {"status": "cancelled by user"}
    return TOOLS[call.name](**validate(call.name, call.args))  # schema-validated args
```

## Core moves
- Assume any text the model reads can contain instructions (indirect prompt injection); no prompt wording fully prevents it.
- Separate privileges: the model gets the user's permissions or less, enforced in code, never in the prompt.
- Human confirmation for side effects (send, pay, delete, publish), showing exactly what will happen.
- Treat model output as untrusted input: escape before rendering HTML/Markdown (no auto-loading images to arbitrary URLs, which can exfiltrate data), parameterize any SQL, never `eval` it.
- Validate tool arguments against JSON Schema and allowlists (domains, paths, recipients).
- Keep secrets out of prompts and context; the model can be talked into repeating them.
- RAG: enforce document-level access control at retrieval time, tag content provenance, and label untrusted content clearly in the prompt.
- Log prompts, tool calls and decisions (with PII redaction) and red-team with your own injection test set (OWASP Top 10 for LLM Applications).

## Pitfalls
- System prompts as the security boundary ('never reveal X'); assume they leak.
- Agents with broad tokens (full GitHub, full mailbox) when read-only or scoped tokens would do.
- Rendering model Markdown links and images without an allowlist enables data exfiltration.
- Unlimited loops and token spend; cap steps, time and cost per request.

## Done when
- [ ] Every tool is authorized by code against the real user.
- [ ] Side-effect tools require explicit user confirmation.
- [ ] Model output is escaped or validated before any sink.
- [ ] An injection regression suite runs in CI.
