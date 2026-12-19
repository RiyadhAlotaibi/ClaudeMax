---
id: sec-threat-modeling-stride
title: Threat Modelling with STRIDE
category: security
tags: [threat-modeling, stride, design-review, dfd]
summary: Run a one-hour STRIDE threat model on a feature: draw the data flow, list threats per element, and turn them into tickets.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Threat Modelling with STRIDE

**Use when:** Designing a new feature, service or integration, especially one touching auth, payments, personal data or external input.

## Quick start
```text
Feature: Checkout with saved cards
DFD: [Browser] -> (HTTPS) -> [API] -> [Payments svc] -> (TLS) -> [Payment gateway]
                               |-> [Orders DB]          trust boundary: Internet | VPC

| Element        | S | T | R | I | D | E | Threat -> Mitigation                                   |
|----------------|---|---|---|---|---|---|--------------------------------------------------------|
| Browser->API   | x | x |   | x |   |   | Session theft -> HttpOnly cookie, TLS, CSRF token       |
| API            |   |   | x |   | x | x | Refund abuse -> role check, audit log, rate limit       |
| Orders DB      |   | x |   | x |   |   | Data leak -> least privilege user, encryption at rest   |
| Gateway hook   | x | x |   |   |   |   | Forged webhook -> verify HMAC signature + timestamp     |
```

## Core moves
- Four questions: What are we building? What can go wrong? What are we going to do about it? Did we do a good job?
- Draw a data flow diagram with processes, data stores, external entities, flows and trust boundaries (OWASP Threat Dragon or a whiteboard).
- STRIDE per element: Spoofing (authn), Tampering (integrity), Repudiation (logging), Information disclosure (confidentiality), Denial of service (availability), Elevation of privilege (authz).
- Focus on flows crossing trust boundaries; most real threats live there.
- Rate each threat simply (High/Medium/Low by impact and likelihood) and stop after the top 10.
- Every High threat becomes a ticket with an owner and an acceptance test.
- Timebox to 60 to 90 minutes with developer, product owner and one security-minded reviewer.
- Store the model next to the code (`docs/threat-model.md`) and revisit when the design changes.

## Pitfalls
- Modelling the whole company at once; scope to one feature or service.
- Producing a document no one reads; output must be tickets.
- Listing generic threats ('hackers') instead of specific abuse ('user replays refund webhook').
- Skipping abuse cases of legitimate features (coupon stacking, refund loops).

## Done when
- [ ] A DFD with trust boundaries exists for the feature.
- [ ] Each element has STRIDE threats considered.
- [ ] High threats are tickets with owners and tests.
- [ ] The model is committed to the repo with a review date.
