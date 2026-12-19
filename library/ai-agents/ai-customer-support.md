---
id: ai-customer-support
title: AI customer support
category: ai-agents
tags: [support, helpdesk, triage, knowledge-base, escalation]
summary: Run AI-assisted support that triages tickets, drafts grounded replies, escalates well and measures resolution, not just deflection.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# AI customer support

**Use when:** a store or SaaS gets more tickets than the team can answer well, across email, chat and WhatsApp.

## Quick start
```text
Inbound -> classify (intent, language, urgency, sentiment) -> retrieve policy + order data
  -> draft reply with citations -> confidence check
  -> high confidence + low risk: send
  -> otherwise: agent inbox with the draft pre-filled
-> log outcome (resolved, reopened, CSAT)
```
Triage schema:
```json
{"intent": "return|where_is_order|damaged|payment|product|other",
 "urgency": 1, "sentiment": "angry|neutral|happy", "needs_human": true, "reason": "..."}
```

## Core moves
- Start as agent assist (drafts for humans) for 2 weeks; auto-send only intents with 95 percent approval.
- Ground every reply in the policy doc and live order data; no invented dates or refunds.
- Always offer a human path in one tap; say clearly it is an AI assistant.
- Angry or VIP customers route to humans first, even if the bot could answer.
- Measure resolution rate, reopen rate, CSAT and time to first response. Deflection alone hides bad answers.
- Feed every human edit back as a labeled example for the eval set.
- Weekly review of the 20 worst-rated conversations.

## Pitfalls
- Bot loops ("I did not understand") with no escape.
- Promising compensation the policy does not allow.
- One prompt for all intents; damaged-item and payment issues need different tools and tone.
- Ignoring Arabic dialect and mixed-language messages in evaluation.

## Done when
- [ ] Triage accuracy over 90 percent on 200 real tickets.
- [ ] Auto-send limited to measured safe intents.
- [ ] Human handoff available everywhere.
- [ ] Dashboard tracks resolution, reopen and CSAT.
