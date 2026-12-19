---
id: ai-responsible-disclosure
title: Responsible AI and disclosure
category: ai-agents
tags: [responsible-ai, disclosure, transparency, bias, consent]
summary: Ship AI features honestly: disclose AI use, label generated media, test for bias, get consent and give users control.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Responsible AI and disclosure

**Use when:** you launch any user-facing AI feature: a chatbot, generated product copy, AI images in ads, voice clones, automated decisions.

## Quick start
Disclosure copy that works:
```text
Chat header:  "مساعد ذكي (AI) - تقدر تطلب موظف في أي وقت"  / "AI assistant - ask for a person anytime"
Ad footer:    "Image created with AI"
Decision:     "This recommendation was generated automatically. Reply 'review' to have a person check it."
```
Pre-launch checklist file `docs/ai-card.md`:
```text
Purpose, model and version, data used, known limits, languages tested,
bias tests run and results, human fallback, owner, review date
```

## Core moves
- Tell users when they talk to AI and when content is AI-generated. Do not present a bot as a named human.
- Give a human path for anything that affects money, access or reputation.
- Test fairness on your real groups: Arabic vs English users, dialects, cities, gender where relevant. Compare error rates.
- Get explicit consent before using someone's voice, face or messages for training or cloning.
- Minimize data: send the model only what the task needs; set retention periods.
- Keep a changelog of model and prompt changes with eval results.
- Publish a short, plain-language AI use note on the site.

## Pitfalls
- Fake reviews or testimonials written by AI. Misleading and often illegal.
- Hiding disclosure in terms and conditions nobody reads.
- Deepfake-style ads using real people without consent.
- Assuming the model is neutral; measure.

## Done when
- [ ] Disclosure visible at the point of interaction.
- [ ] AI card filled and reviewed by someone other than the builder.
- [ ] Bias test results recorded per user group.
- [ ] Consent records exist for any personal likeness or voice.
