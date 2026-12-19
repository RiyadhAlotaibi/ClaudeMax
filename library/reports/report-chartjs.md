---
id: report-chartjs
title: Charts with Chart.js
category: reports
tags: [chartjs, javascript, charts, html, rtl, print]
summary: Draw house-palette Chart.js line, bar and doughnut charts that print to PDF correctly and support Arabic RTL.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Charts with Chart.js

**Use when:** an HTML report or web dashboard needs light, interactive charts with a small bundle (about 70 KB gzip).

## Quick start
```html
<canvas id="rev" height="260"></canvas>
<script src="chart.umd.min.js"></script><!-- vendor the file for offline PDFs -->
<script>
const CM = ["#B07A45","#1F8A70","#D4A73C","#C96A8A","#6B3FA0","#22C9A0","#7A7068"];
Chart.defaults.font.family = "Inter, 'IBM Plex Sans Arabic', sans-serif";
Chart.defaults.color = "#6F665C";
Chart.defaults.borderColor = "#E9E1D6";
Chart.defaults.animation = false;            // required for print
new Chart(document.getElementById("rev"), {
  type: "line",
  data: { labels: ["Jun","Jul","Aug","Sep","Oct","Nov"],
    datasets: [{ label: "Revenue (SAR)", data: [210e3,240e3,228e3,301e3,349e3,412e3],
      borderColor: CM[0], backgroundColor: CM[0] + "22", fill: true, tension: .35, pointRadius: 0 }] },
  options: { responsive: true, maintainAspectRatio: false,
    plugins: { legend: { display: false },
      tooltip: { callbacks: { label: c => "SAR " + c.parsed.y.toLocaleString("en-US") } } },
    scales: { y: { beginAtZero: true, ticks: { callback: v => (v/1000) + "K" } },
              x: { grid: { display: false } } } }
});
</script>
```
Install for a bundled app (ask first): `npm i chart.js`

## Core moves
- Wrap each canvas in a div with a fixed height and set `maintainAspectRatio: false`.
- `animation: false` for anything that will be printed or screenshotted.
- Horizontal sorted bars: `type: "bar", options: { indexAxis: "y" }` and sort the data array first.
- Doughnut: `cutout: "68%"`, max 4 slices, value in the centre with a small plugin or an overlaid div.
- RTL: `plugins.legend.rtl = true`, `plugins.tooltip.rtl = true`, and `scales.x.reverse = true` so time reads right to left.
- Before printing, swap canvases for images to get crisp PDFs: `img.src = chart.toBase64Image("image/png", 1)`.
- Set `devicePixelRatio: 2` in options for sharp exports.

## Pitfalls
- Chart inside a hidden tab renders at 0 px. Call `chart.resize()` when the tab opens.
- CDN script not loaded in headless print. Vendor `chart.umd.min.js` next to the HTML.
- Hex alpha suffix ("22") only works on 6 digit hex colours.

## Done when
- [ ] Charts use the house palette and fonts.
- [ ] Tooltips and ticks show SAR with thousands separators.
- [ ] Charts appear fully drawn in the PDF.
- [ ] RTL pages reverse the x axis and legend.
