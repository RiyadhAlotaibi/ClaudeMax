---
id: report-plotly
title: Charts with Plotly
category: reports
tags: [plotly, python, charts, interactive, html, kaleido]
summary: Build house-styled Plotly charts in Python, export standalone interactive HTML or static PNG/SVG with Kaleido.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Charts with Plotly

**Use when:** analysis lives in Python and the output should be interactive HTML (zoom, hover) or a static image from the same code.

## Quick start
Install (ask first): `pip install plotly kaleido pandas`
```python
import plotly.graph_objects as go
import plotly.io as pio
import pandas as pd

pio.templates["claudemax"] = go.layout.Template(layout=dict(
    font=dict(family="Inter, IBM Plex Sans Arabic, sans-serif", color="#1A1714", size=13),
    colorway=["#B07A45","#1F8A70","#D4A73C","#C96A8A","#6B3FA0","#22C9A0","#7A7068"],
    paper_bgcolor="#FFFFFF", plot_bgcolor="#FFFFFF",
    xaxis=dict(showgrid=False, linecolor="#E9E1D6"),
    yaxis=dict(gridcolor="#F0EAE1", zeroline=False),
    margin=dict(l=60, r=30, t=60, b=40),
    hoverlabel=dict(font_family="Inter"),
))
pio.templates.default = "simple_white+claudemax"

df = pd.DataFrame({"month": pd.date_range("2026-06-01", periods=6, freq="MS"),
                   "revenue": [210e3, 240e3, 228e3, 301e3, 349e3, 412e3]})
fig = go.Figure(go.Scatter(x=df.month, y=df.revenue, mode="lines", line=dict(width=3),
                           fill="tozeroy", fillcolor="rgba(176,122,69,.12)",
                           hovertemplate="%{x|%b %Y}<br>SAR %{y:,.0f}<extra></extra>"))
fig.update_layout(title="Revenue doubled since June", yaxis_tickprefix="SAR ", yaxis_tickformat=",.0f")
fig.write_html("revenue.html", include_plotlyjs="cdn", full_html=True)
fig.write_image("revenue.png", width=1200, height=600, scale=2)
```

## Core moves
- `include_plotlyjs=True` embeds about 3.5 MB for fully offline files, `"cdn"` keeps files small.
- `write_image` needs Kaleido. Use `.svg` for PDFs and `scale=2` for PNG.
- Hover text with `hovertemplate` and `<extra></extra>` to hide the trace box.
- Number formats are d3: `",.0f"` thousands, `".1%"` percent, `"$,.2s"` for 412k style.
- Express for speed: `px.bar(df, x="revenue", y="city", orientation="h", text_auto=",.0f")`.
- Embed several figures in one HTML: `fig.to_html(full_html=False, include_plotlyjs=False)` per chart and load plotly.js once.
- Arabic labels render correctly in the browser. For static images use a font that is installed locally.

## Pitfalls
- Kaleido 1.x needs a local Chrome. If export hangs, run `plotly_get_chrome` (ask first) or pin `kaleido==0.2.1`.
- Default template is busy. Always set the house template before creating figures.
- Very large scatter (over 100k points) is slow in SVG. Use `go.Scattergl`.

## Done when
- [ ] All figures use the claudemax template.
- [ ] Hover and axis formats show SAR and separators.
- [ ] Static exports exist for the PDF version.
