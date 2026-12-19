---
id: report-echarts
title: Charts with Apache ECharts
category: reports
tags: [echarts, javascript, charts, theme, rtl, svg]
summary: Register a ClaudeMax ECharts theme and render rich charts (bars, heatmaps, maps, gauges) as crisp SVG for reports.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Charts with Apache ECharts

**Use when:** the report needs charts Chart.js lacks (heatmap calendars, Sankey, treemap, geo maps, gauges) or large datasets above 10k points.

## Quick start
```html
<div id="c" style="width:100%;height:320px"></div>
<script src="echarts.min.js"></script>
<script>
echarts.registerTheme("claudemax", {
  color: ["#B07A45","#1F8A70","#D4A73C","#C96A8A","#6B3FA0","#22C9A0","#7A7068"],
  backgroundColor: "transparent",
  textStyle: { fontFamily: "Inter, 'IBM Plex Sans Arabic', sans-serif", color: "#1A1714" },
  categoryAxis: { axisLine: { lineStyle: { color: "#E9E1D6" } }, axisTick: { show: false } },
  valueAxis: { splitLine: { lineStyle: { color: "#F0EAE1" } }, axisLine: { show: false } }
});
const chart = echarts.init(document.getElementById("c"), "claudemax", { renderer: "svg" });
chart.setOption({
  animation: false,
  grid: { left: 90, right: 30, top: 20, bottom: 30 },
  xAxis: { type: "value", axisLabel: { formatter: v => v/1000 + "K" } },
  yAxis: { type: "category", data: ["Dammam","Makkah","Jeddah","Riyadh"] },
  series: [{ type: "bar", data: [38e3, 52e3, 97e3, 190e3], barWidth: 18,
    itemStyle: { borderRadius: [0, 9, 9, 0] },
    label: { show: true, position: "right", formatter: p => "SAR " + p.value.toLocaleString("en-US") } }]
});
window.addEventListener("resize", () => chart.resize());
</script>
```
Install (ask first): `npm i echarts`

## Core moves
- Use `renderer: "svg"` for PDFs: vector output, sharp at any zoom, selectable text.
- `animation: false` before printing or screenshotting.
- Export an image: `chart.getDataURL({ type: "png", pixelRatio: 2, backgroundColor: "#fff" })`.
- Calendar heatmap for daily orders: `calendar: { range: "2026" }` plus `series: [{ type: "heatmap", coordinateSystem: "calendar" }]`.
- Large series: `sampling: "lttb"` on line series keeps shape with fewer points.
- RTL: `xAxis.inverse = true`, `yAxis.position = "right"`, `legend.right = 0`, `tooltip.textStyle.align = "right"`.
- Server-side render in Node 18+ without a browser: `echarts.init(null, null, { renderer: "svg", ssr: true, width: 800, height: 400 })` then `chart.renderToSVGString()`.

## Pitfalls
- Container with height 0 renders nothing. Always set an explicit height.
- Forgetting `chart.dispose()` in single page apps leaks memory on route changes.
- The full build is about 1 MB. Import only needed charts with `echarts/core` in bundled apps.

## Done when
- [ ] Theme registered once and used by every chart.
- [ ] Charts are SVG in the printed PDF.
- [ ] Labels show units and thousands separators.
