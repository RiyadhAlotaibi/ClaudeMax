---
id: report-limits-caveats
title: Honest Limits and Caveats Section
category: reports
tags: [caveats, limitations, data-quality, confidence, honesty]
summary: Write a short limits and caveats section that states data gaps, sample sizes, assumptions and confidence without burying the findings.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Honest Limits and Caveats Section

**Use when:** every report that draws conclusions from data, scans or tests. Place it after the findings, before the appendix.

## Quick start
```markdown
## Limits and caveats
- **Coverage:** data covers 1 Sep to 30 Nov 2026, store orders only. Marketplace (Noon) sales are not included, about 12% of revenue.
- **Data quality:** 3.4% of orders had no city; they are counted in totals but excluded from the city chart.
- **Sample size:** the Dammam segment has 84 orders; its trend is directional only.
- **Assumptions:** revenue is VAT-inclusive; COGS uses the October supplier price list for all months.
- **Not measured:** profit per order after shipping refunds; customer satisfaction.
- **Confidence:** High for totals and trends; Medium for the cause of higher returns (based on 41 return notes).
- **What would change our view:** if size-guide fixes do not cut returns below 5% within 6 weeks.
```

## Core moves
- Five fixed headings: Coverage, Data quality, Sample size, Assumptions, Not measured. Add Confidence and "What would change our view" for decisions.
- Quantify every caveat: "3.4% missing" beats "some missing".
- Confidence levels with meaning: High (multiple sources agree, large n), Medium (one source or n 100 to 1,000), Low (n under 100, early signal, or inferred).
- State the effect of each limit on the conclusion: "does not change the ranking" or "could reverse the Jeddah result".
- For scans and audits: list what was not tested (out of scope systems, authenticated pages, mobile apps).
- Keep it to 4 to 8 bullets. Long lists of caveats read as hedging.
- Tools have limits too: Lighthouse is lab data, antivirus scans miss unknown threats, forecasts are ranges.

## Pitfalls
- Hiding caveats in the appendix while the summary sounds certain. The summary must carry the confidence level.
- Vague disclaimers ("results may vary"). Name the specific gap and its size.
- Over-claiming causation from correlation: write "coincided with", not "caused", unless an experiment showed it.

## Done when
- [ ] Coverage, data quality, sample size, assumptions and not measured are each stated with numbers.
- [ ] Confidence level appears in both this section and the summary.
- [ ] Each caveat says how it affects the conclusion.
