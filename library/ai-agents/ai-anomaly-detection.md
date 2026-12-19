---
id: ai-anomaly-detection
title: Anomaly detection
category: ai-agents
tags: [anomaly-detection, isolation-forest, time-series, monitoring, fraud]
summary: Detect unusual orders, traffic spikes and sensor readings with robust statistics, Isolation Forest and seasonal baselines.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Anomaly detection

**Use when:** you need alerts for odd events: a sudden sales drop, suspicious orders, login bursts, server metrics that drift.

## Quick start
Robust z-score on daily orders:
```python
import pandas as pd, numpy as np
s = pd.read_csv("daily_orders.csv", parse_dates=["day"]).set_index("day")["orders"]
med = s.rolling(28).median(); mad = (s - med).abs().rolling(28).median()
z = 0.6745 * (s - med) / mad.replace(0, np.nan)
alerts = s[z.abs() > 3.5]
```
Multivariate orders:
```python
from sklearn.ensemble import IsolationForest
X = orders[["amount_sar", "items", "minutes_to_checkout", "addr_changes", "is_new_customer"]]
iso = IsolationForest(contamination=0.01, random_state=42).fit(X)
orders["anomaly"] = iso.predict(X) == -1
```

## Core moves
- Start with robust stats (median and MAD); they ignore the outliers you are hunting.
- Model seasonality: weekday vs weekend, payday (27th), Ramadan, White Friday, Saudi National Day.
- Compare to the same weekday last 4 weeks rather than yesterday.
- Isolation Forest for many features; set `contamination` to your expected alert rate.
- Rank alerts by impact (SAR at risk), not only by score.
- Every alert needs a human-readable reason ("amount 9x customer median").
- Track precision of alerts weekly; tune thresholds to keep noise low.

## Pitfalls
- Alert floods. More than 5 a day and people stop reading. Raise thresholds or group.
- Training on data that already contains the fraud; it learns fraud as normal.
- Ignoring known events and alerting every Eid.
- Blocking customers automatically on a score alone. Review first.

## Done when
- [ ] Baselines account for weekly and seasonal patterns.
- [ ] Alerts include a reason and an impact estimate.
- [ ] Alert precision measured over two weeks.
- [ ] Known events calendar is in the pipeline.
