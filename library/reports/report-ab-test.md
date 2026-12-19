---
id: report-ab-test
title: A/B Test Analysis
category: reports
tags: [ab-test, statistics, conversion, significance, sample-size]
summary: Plan and analyse A/B tests: sample size before, two-proportion z-test and confidence interval after, and an honest decision.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# A/B Test Analysis

**Use when:** comparing two versions of a page, price, email or checkout on conversion or another yes/no outcome.

## Quick start
Before the test, size it:
```python
from statsmodels.stats.power import NormalIndPower
from statsmodels.stats.proportion import proportion_effectsize
base, target = 0.020, 0.024                       # 2.0% now, want to detect 2.4%
n = NormalIndPower().solve_power(proportion_effectsize(target, base), alpha=0.05, power=0.8)
print(round(n), "sessions per variant")           # about 21,000
```
Rule of thumb: n per variant is about 16 x p(1-p) / delta squared.

After the test:
```python
from statsmodels.stats.proportion import proportions_ztest, confint_proportions_2indep
conv, n = [412, 489], [20500, 20310]               # A, B
z, p = proportions_ztest(conv, n)
lo, hi = confint_proportions_2indep(conv[1], n[1], conv[0], n[0], compare="diff")
ra, rb = conv[0]/n[0], conv[1]/n[1]
print(f"A {ra:.2%}  B {rb:.2%}  lift {rb/ra-1:+.1%}  p={p:.3f}  diff 95% CI [{lo:+.2%}, {hi:+.2%}]")
```
Install (ask first): `pip install statsmodels`

## Core moves
- Write the hypothesis, primary metric, minimum detectable effect and sample size before starting.
- Run full weeks (at least 2) to cover weekday and weekend patterns. Saudi traffic peaks after Isha and on paydays around the 27th.
- Do not stop early when p dips under 0.05. Decide the stopping point in advance.
- Check sample ratio mismatch: a 50/50 split that ends 52/48 on large n signals a bug (chi-square p < 0.01).
- Report the confidence interval of the difference, not just p. "B is +0.03 to +0.67 pp better" is decision ready.
- Guardrail metrics: AOV, refund rate, page speed must not get worse.
- Decision rule: ship if the CI excludes zero and guardrails hold; otherwise keep A or extend once.

## Pitfalls
- Testing 10 variants and reporting the best one. Correct with Bonferroni (alpha / number of comparisons).
- Revenue per visitor is heavy-tailed; use a bootstrap or Mann-Whitney, not a z-test.
- Running during Ramadan and generalising to the rest of the year.

## Done when
- [ ] Hypothesis and sample size recorded before launch.
- [ ] Sample ratio checked.
- [ ] Result reported with p-value, CI and guardrails.
- [ ] A clear ship, keep or extend decision.
