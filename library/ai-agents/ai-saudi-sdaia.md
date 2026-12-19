---
id: ai-saudi-sdaia
title: AI in the Saudi context (SDAIA and PDPL)
category: ai-agents
tags: [saudi, sdaia, pdpl, ai-ethics, compliance, vision-2030]
summary: Build AI products for Saudi users in line with SDAIA AI ethics principles, generative AI guidance and the PDPL data law.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# AI in the Saudi context (SDAIA and PDPL)

**Use when:** you build or deploy AI that processes data of people in Saudi Arabia, or sell AI services to Saudi companies or government.

## Quick start
Map your product to the seven SDAIA AI ethics principles:
```text
Fairness                      -> bias tests per user group
Privacy and security          -> PDPL compliance, encryption, access control
Humanity                      -> human oversight on impactful decisions
Social and environmental good -> stated benefit, no harmful use
Reliability and safety        -> evals, monitoring, fallback
Transparency and explainability -> AI disclosure, reasons for decisions
Accountability and responsibility -> named owner, incident process
```

## Core moves
- PDPL (Personal Data Protection Law, enforced since September 2024, supervised by SDAIA) applies to personal data of people in the Kingdom.
- Have a lawful basis and a privacy notice in Arabic; collect only what you need.
- Cross-border transfer of personal data (for example to a foreign LLM API) has conditions; check the current transfer regulation and document your basis.
- Data breach: notify the regulator promptly (the regulations set a 72-hour window) and affected users when required.
- Sensitive data (health, credit, genetic, religious) needs extra care; avoid sending it to external models.
- Follow SDAIA generative AI guidance: disclose AI content, verify outputs, avoid deepfakes and misinformation.
- Government projects may require data residency in Saudi data centers; ask early.
- Always check the latest official texts on sdaia.gov.sa; versions update.

## Pitfalls
- Sending national ID numbers or health data to an external API without a legal basis.
- English-only privacy notices.
- Treating this playbook as legal advice. Confirm with a qualified Saudi lawyer for real launches.
- Ignoring sector rules (SAMA for finance, MOH for health, CST for telecom).

## Done when
- [ ] Data map lists every personal field, purpose and where it is processed.
- [ ] Arabic privacy notice published.
- [ ] Transfer basis documented for any foreign processing.
- [ ] Breach response plan with owner and 72-hour timeline.
