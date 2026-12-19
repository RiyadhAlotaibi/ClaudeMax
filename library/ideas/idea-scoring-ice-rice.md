---
id: idea-scoring-ice-rice
title: Idea scoring (ICE and RICE)
category: ideas
tags: [prioritization, ice, rice, scoring, decision]
summary: Rank ideas fairly with ICE for quick calls and RICE for roadmaps, using evidence-based confidence instead of gut feel.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Idea scoring (ICE and RICE)

**Use when:** you have more ideas than time and need an order everyone can accept.

## Quick start
```text
ICE (quick, 1-10 each):   score = Impact x Confidence x Ease
RICE (roadmap):           score = (Reach x Impact x Confidence) / Effort
  Reach:      people affected per quarter (a number, e.g. 4,000)
  Impact:     3 massive, 2 high, 1 medium, 0.5 low, 0.25 minimal
  Confidence: 100% data-backed, 80% some evidence, 50% gut
  Effort:     person-weeks
```
```python
ideas = [("Book like last time", 6000, 1, 0.8, 1), ("Stylist photos", 9000, 2, 0.5, 3), ("Loyalty points", 4000, 2, 0.5, 6)]
for n, r, i, c, e in sorted(ideas, key=lambda x: -(x[1]*x[2]*x[3]/x[4])):
    print(f"{n:22} RICE={r*i*c/e:,.0f}")
```

## Example run
Salon app ideas: "Book like last time" RICE 4,800; "Stylist photos" 3,000; "Loyalty points" 667.
Debate: the team loved loyalty points, but confidence was gut (50 percent) and effort 6 weeks. Decision: ship "book like last time" this sprint, run a 1-week fake-door test for loyalty to raise confidence before scoring again.

## Core moves
- Confidence must cite evidence: a test, data, interviews. No evidence = 50 percent max.
- Use real reach numbers from analytics, not "a lot".
- Score in a group, silently first, then discuss big disagreements only.
- Re-score after each experiment; scores are not permanent.
- Use ICE for marketing tests and small bets, RICE for product roadmaps.

## Pitfalls
- Inflating impact for pet ideas. Ask "compared to what?".
- Treating the score as the decision; it is input to judgment.
- Forgetting strategic must-dos (legal, security) that do not score well but are required.

## Done when
- [ ] All candidate ideas scored with written evidence for confidence.
- [ ] Ranked list shared with reasons.
- [ ] Top item has an owner and start date; low-confidence items have a test.
