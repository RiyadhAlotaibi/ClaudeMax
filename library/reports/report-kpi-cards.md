---
id: report-kpi-cards
title: KPI Cards
category: reports
tags: [kpi, cards, html, css, sparkline, dashboard]
summary: Build house-style KPI cards with value, delta, target and an inline SVG sparkline that work on screen and in print.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# KPI Cards

**Use when:** a report or dashboard opens with 3 to 6 headline metrics that need to be read in two seconds.

## Quick start
```html
<style>
.kpis{display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:14px}
.kpi{background:var(--cm-surface);border:1px solid var(--cm-line);border-radius:18px;padding:16px 18px}
.kpi .label{font-size:12px;letter-spacing:.06em;text-transform:uppercase;color:var(--cm-muted)}
.kpi .value{font:400 34px/1.1 "Instrument Serif",serif;font-variant-numeric:tabular-nums;margin:6px 0}
.kpi .delta{font-size:13px;font-weight:600}
.up{color:#1F8A70}.down{color:#B4413C}.flat{color:var(--cm-muted)}
.kpi svg{display:block;width:100%;height:28px;margin-top:8px}
</style>
<div class="kpis">
  <div class="kpi">
    <div class="label">Revenue</div>
    <div class="value">SAR 412,300</div>
    <div class="delta up">+18.0% vs Oct</div>
    <svg viewBox="0 0 100 28" preserveAspectRatio="none">
      <polyline fill="none" stroke="#B07A45" stroke-width="2" points="0,22 20,18 40,20 60,12 80,9 100,4"/>
    </svg>
  </div>
</div>
```
```python
def sparkline(values, w=100, h=28, pad=2):
    lo, hi = min(values), max(values)
    span = (hi - lo) or 1
    step = w / (len(values) - 1)
    pts = [f"{i*step:.1f},{h - pad - (v - lo) / span * (h - 2*pad):.1f}" for i, v in enumerate(values)]
    return " ".join(pts)
```

## Core moves
- 3 to 6 cards per row. More than 6 means some are not key.
- Each card: label, value, delta with comparison period, optional target and sparkline.
- Delta colour depends on direction of good: a rise in return rate is red, not green. Store `good: "up" | "down"` per metric.
- Never rely on colour alone. Prefix the sign (+/-) and name the period ("vs Oct").
- Use `font-variant-numeric: tabular-nums` so digits align across cards.
- Round for reading: SAR 412.3K on cards, full precision in the tables.
- Sparklines show 6 to 12 points, no axes, last point optionally marked with a 3px circle.

## Pitfalls
- Percent of a percent: conversion moving 2.0% to 2.4% is +0.4 pp or +20%. Say which.
- Delta against a tiny base (+400% from 2 orders) misleads. Show "n/a" under a minimum base, for example 30.
- Cards that wrap to 1 per row on A4 print. Set a print rule `grid-template-columns: repeat(3,1fr)`.

## Done when
- [ ] Each card has label, value, unit, delta and comparison period.
- [ ] Good and bad direction is correct per metric.
- [ ] Values match the detailed tables exactly.
- [ ] Cards stay 3 per row in the PDF.
