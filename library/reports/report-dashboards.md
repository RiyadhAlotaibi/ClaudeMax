---
id: report-dashboards
title: Dashboards with Streamlit, Grafana and Metabase
category: reports
tags: [dashboard, streamlit, grafana, metabase, docker, bi]
summary: Pick and stand up a live dashboard: Streamlit for custom Python apps, Grafana for metrics and alerts, Metabase for SQL self-service BI.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Dashboards with Streamlit, Grafana and Metabase

**Use when:** a report needs to refresh itself and be explored, not mailed once a month.

## Quick start
| Need | Tool |
| --- | --- |
| Custom Python analysis, filters, house styling | Streamlit |
| Server metrics, uptime, logs, alerts, time series | Grafana |
| Business people asking questions of a SQL database | Metabase |

Streamlit (ask first): `pip install streamlit plotly pandas`, then `streamlit run app.py`
```python
import streamlit as st, pandas as pd, plotly.express as px
st.set_page_config(page_title="RiyadhShop sales", layout="wide")
@st.cache_data(ttl=600)
def load(): return pd.read_parquet("orders_clean.parquet")
o = load()
city = st.sidebar.multiselect("City", sorted(o.city.unique()))
if city: o = o[o.city.isin(city)]
m = o.set_index("created_at").total.resample("MS").sum()
c1, c2, c3 = st.columns(3)
c1.metric("Revenue", f"SAR {m.iloc[-1]:,.0f}", f"{(m.iloc[-1]/m.iloc[-2]-1):+.1%}")
c2.metric("Orders", f"{o.order_id.nunique():,}")
c3.metric("AOV", f"SAR {o.total.mean():,.0f}")
st.plotly_chart(px.area(m, labels={"value": "SAR"}), use_container_width=True)
```
House theme in `.streamlit/config.toml`:
```toml
[theme]
primaryColor = "#B07A45"
backgroundColor = "#FFFFFF"
secondaryBackgroundColor = "#FAF7F2"
textColor = "#1A1714"
```
Grafana and Metabase with Docker (ask first):
```bash
docker run -d --name grafana -p 3000:3000 -v grafana-data:/var/lib/grafana grafana/grafana
docker run -d --name metabase -p 3001:3000 -v metabase-data:/metabase.db metabase/metabase
```

## Core moves
- Top row: 3 to 5 KPI tiles. Second row: one trend chart. Then breakdowns. Filters on the left or top.
- Cache queries (Streamlit `ttl=600`, Metabase question caching) so the database is not hit per click.
- Connect read-only database users only. Never give a dashboard a write account.
- Grafana alerts: notify when error rate over 2% for 5 minutes or orders per hour drop 50% vs the same hour last week.
- Metabase: build "Questions" in the query builder, then add to a dashboard with date and city filters.
- Put them behind login. Streamlit Community Cloud apps are public unless restricted.

## Pitfalls
- Default Grafana login admin/admin must be changed at first start.
- Metabase H2 storage is for trials. Use Postgres for its app database in production.
- Twenty charts on one page. If a chart has no owner who acts on it, remove it.

## Done when
- [ ] Tool chosen with a reason from the table.
- [ ] Dashboard uses a read-only data connection and requires login.
- [ ] KPI tiles match the official monthly report numbers.
