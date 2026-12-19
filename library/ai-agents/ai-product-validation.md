---
id: ai-product-validation
title: AI product ideas validation
category: ai-agents
tags: [ai-product, validation, mvp, wizard-of-oz, evals]
summary: Validate an AI product idea in days: real user problem, wizard-of-oz test, eval feasibility, unit economics and a go or kill call.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# AI product ideas validation

**Use when:** you have an AI product idea (Arabic contract reviewer, salon booking agent, store copywriter) and want evidence before building.

## Quick start
1. Problem proof: talk to 8 target users. Ask about the last time they had the problem and what it cost them.
2. Wizard-of-oz: deliver the result by hand (you plus Claude in a chat) to 5 users for one week.
3. Feasibility: build 30 real inputs, run the core prompt, score with a rubric. Need 80 percent "usable" to proceed.
4. Economics: cost per task (tokens x price) vs what users pay. Target gross margin over 70 percent.
5. Moat check: what gets better with your data, workflow or distribution that a generic chatbot cannot copy?
6. Decide: go, pivot or kill, written in one paragraph with the numbers.

Example: "Arabic lease checker for Riyadh renters". 8 interviews, 6 had signed leases they did not fully read. Wizard-of-oz on 5 leases found 2 risky clauses each. Eval: 26 of 30 usable. Cost 0.9 SAR per lease, price 19 SAR. Go, with Ejar contract format as the wedge.

## Core moves
- Validate the problem before the model. Most failures are "nobody needed it".
- Compare against the free alternative: a user pasting into a general chatbot.
- Measure willingness to pay with a real payment link or pre-order, not a survey.
- Know where errors hurt: legal, medical and money need human review in the loop.
- Keep the first version narrow: one document type, one dialect, one city.

## Pitfalls
- Building a full app before 5 people used the manual version.
- Demo-driven decisions: one great example hides a 50 percent failure rate.
- Ignoring regulation (data protection, licensed advice).
- Pricing below token cost at scale.

## Done when
- [ ] 8 interviews and 5 wizard-of-oz users documented.
- [ ] Eval score on 30 real inputs recorded.
- [ ] Unit economics sheet shows margin.
- [ ] Written go, pivot or kill decision.
