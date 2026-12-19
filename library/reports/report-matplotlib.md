---
id: report-matplotlib
title: Matplotlib in the House Palette
category: reports
tags: [matplotlib, python, charts, style, arabic, png, svg]
summary: Style matplotlib with a ClaudeMax mplstyle, export print-sharp SVG and PNG, and render Arabic labels with reshaping.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Matplotlib in the House Palette

**Use when:** charts are produced in Python scripts or notebooks for PDF, Word or PowerPoint reports.

## Quick start
Save as `claudemax.mplstyle`:
```text
axes.prop_cycle: cycler('color', ['B07A45','1F8A70','D4A73C','C96A8A','6B3FA0','22C9A0','7A7068'])
axes.edgecolor: E9E1D6
axes.labelcolor: 6F665C
axes.spines.top: False
axes.spines.right: False
axes.grid: True
axes.grid.axis: y
grid.color: F0EAE1
xtick.color: 6F665C
ytick.color: 6F665C
font.family: sans-serif
font.sans-serif: Inter, IBM Plex Sans Arabic, Segoe UI, DejaVu Sans
font.size: 11
figure.dpi: 150
savefig.bbox: tight
savefig.facecolor: white
```
```python
import matplotlib.pyplot as plt
from matplotlib.ticker import FuncFormatter
plt.style.use("claudemax.mplstyle")
cities, rev = ["Dammam","Makkah","Jeddah","Riyadh"], [38e3, 52e3, 97e3, 190e3]
fig, ax = plt.subplots(figsize=(7, 3.2))
bars = ax.barh(cities, rev, color=["#C9C1B6"]*3 + ["#B07A45"])
ax.bar_label(bars, labels=[f"SAR {v:,.0f}" for v in rev], padding=4)
ax.xaxis.set_major_formatter(FuncFormatter(lambda v, _: f"{v/1000:.0f}K"))
ax.set_title("Riyadh drives half of revenue", loc="left", fontsize=14)
fig.savefig("cities.svg"); fig.savefig("cities.png", dpi=200)
```

## Core moves
- Figure sizes in inches for A4: full width 7 x 3.2, half width 3.4 x 2.6.
- Highlight one bar with the accent and grey the rest for a story chart.
- `ax.bar_label` puts values on bars, then hide the value axis if it repeats them.
- Titles left-aligned (`loc="left"`) read like a headline.
- Arabic text (ask first to install): `pip install arabic-reshaper python-bidi`, then
  `from bidi.algorithm import get_display; import arabic_reshaper; t = get_display(arabic_reshaper.reshape("الرياض"))`.
- SVG for PDF and web, PNG at 200 dpi for Word and PowerPoint.
- Close figures in loops with `plt.close(fig)` to avoid memory growth.

## Pitfalls
- Arabic shows as disconnected letters without reshaping. Always pass labels through the helper.
- Missing font silently falls back to DejaVu. Check with `matplotlib.font_manager.findfont("Inter")`.
- Tight layout cuts long labels: use `savefig.bbox: tight` as in the style file.

## Done when
- [ ] Every chart uses the style file.
- [ ] Arabic labels connect and read right to left.
- [ ] Exports exist as SVG and 200 dpi PNG.
