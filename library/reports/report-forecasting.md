---
id: report-forecasting
title: Forecasting Basics
category: reports
tags: [forecasting, time-series, statsmodels, holt-winters, ramadan, sales]
summary: Forecast sales with honest baselines, Holt-Winters and Hijri-aware event flags, and report accuracy with MAPE and ranges.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Forecasting Basics

**Use when:** planning stock, cash or targets for the next weeks or months from past sales.

## Quick start
Install (ask first): `pip install statsmodels pandas`
```python
import pandas as pd, numpy as np
from statsmodels.tsa.holtwinters import ExponentialSmoothing
s = (pd.read_parquet("orders_clean.parquet").set_index("created_at").total
       .resample("W-SAT").sum())                         # weeks ending Saturday
train, test = s[:-8], s[-8:]

naive = pd.Series(train.iloc[-52:-44].values, index=test.index)        # same weeks last year
hw = ExponentialSmoothing(train, trend="add", seasonal="mul", seasonal_periods=52).fit()
pred = hw.forecast(8)

mape = lambda a, f: (np.abs(a - f) / a).mean() * 100
print(f"seasonal naive MAPE {mape(test, naive):.1f}%  Holt-Winters MAPE {mape(test, pred):.1f}%")

final = ExponentialSmoothing(s, trend="add", seasonal="mul", seasonal_periods=52).fit()
fc = final.forecast(12)
resid_sd = (s - final.fittedvalues).std()
band = pd.DataFrame({"forecast": fc, "low": fc - 1.28 * resid_sd, "high": fc + 1.28 * resid_sd})  # about 80%
```

## Core moves
- Always beat a baseline first: last value, moving average, or same period last year. If the model does not beat it, report the baseline.
- Weekly data needs 2+ years for yearly seasonality (52 periods). With less, use monthly data or a simple trend.
- Hijri events move about 11 days earlier each Gregorian year. Add flags for Ramadan, Eid al-Fitr, Eid al-Adha weeks instead of relying on yearly seasonality. Fixed dates: Founding Day 22 Feb, National Day 23 Sep, White Friday late November.
- Report a range (80% interval), never a single number.
- Holdout test: hide the last 8 weeks, forecast them, report MAPE. Under 15% weekly is good for a small store.
- Re-forecast monthly and track forecast vs actual in the monthly report.
- For many SKUs, forecast categories then split by recent share.

## Pitfalls
- Promotions and stock-outs distort history. Flag or remove those weeks.
- Multiplicative seasonality fails with zero-sales periods. Use additive or add 1.
- Extrapolating a launch-month spike as trend.

## Done when
- [ ] Model compared with a seasonal naive baseline on a holdout.
- [ ] Forecast reported with a range.
- [ ] Hijri event weeks flagged.
- [ ] MAPE stated in the report.
