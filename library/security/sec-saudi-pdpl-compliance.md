---
id: sec-saudi-pdpl-compliance
title: Saudi PDPL Compliance Basics
category: security
tags: [pdpl, saudi, sdaia, privacy-law]
summary: Prepare a Saudi app or store for the Personal Data Protection Law: legal basis, privacy notice, rights, breach notice and transfers.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Saudi PDPL Compliance Basics

**Use when:** Processing personal data of people in Saudi Arabia, such as a Salla or Shopify store, an app, or a service with Saudi customers.

## Quick start
```text
PDPL readiness checklist (verify against the current SDAIA regulations before relying on it)
[ ] Records of processing: what data, purpose, legal basis, retention, recipients
[ ] Privacy notice in Arabic (and English) shown before collection, linked in footer and checkout
[ ] Consent captured and logged where consent is the basis (marketing SMS, WhatsApp, cookies)
[ ] Rights flow: access, correction, deletion, copy of data; answer within the regulatory deadline
[ ] Breach procedure: notify SDAIA within 72 hours of awareness when harm is likely
[ ] Cross-border transfer assessment for hosting or vendors outside KSA
[ ] Processor contracts with every vendor handling the data
[ ] DPO or responsible person named where required
```

## Core moves
- The PDPL is enforced by SDAIA (Saudi Data and AI Authority); read the law plus its Implementing Regulation and Transfer Regulation on sdaia.gov.sa.
- Every processing activity needs a legal basis: consent, contract, legal obligation, vital interest, or legitimate interest (with limits on sensitive data).
- Sensitive data (health, genetic, credit, religious belief, criminal records, among others) needs extra care and usually explicit consent.
- Marketing messages need opt-in consent and an easy opt-out in every message.
- Transfers outside the Kingdom must meet the transfer regulation conditions; prefer hosting in KSA regions when possible.
- Keep a register of breaches and of rights requests with dates and outcomes.
- Map PDPL controls to technical work: encryption, access control, logging, retention jobs (sec-privacy-pii-handling).
- This playbook is engineering guidance, not legal advice; have a Saudi legal advisor confirm obligations.

## Pitfalls
- Copying a GDPR privacy notice without adapting the legal bases, rights timelines and SDAIA contact details.
- Pre-ticked consent boxes for marketing.
- Sending customer lists to foreign tools (CRM, email marketing) without a transfer assessment.
- No owner for rights requests, so deadlines are missed.

## Done when
- [ ] Records of processing exist and are current.
- [ ] Arabic privacy notice is live and linked at every collection point.
- [ ] Consent is logged with timestamp and wording version.
- [ ] Breach and rights request procedures are documented and tested.
