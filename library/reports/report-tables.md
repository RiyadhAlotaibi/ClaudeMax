---
id: report-tables
title: Tables That Read Well
category: reports
tags: [tables, html, css, print, typography, data]
summary: Design report tables with aligned numbers, clear headers, totals and print-safe page breaks in HTML and CSS.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Tables That Read Well

**Use when:** a report shows exact values that a chart cannot carry: line items, findings, rankings, reconciliations.

## Quick start
```html
<style>
table.cm{width:100%;border-collapse:collapse;font-size:13px;font-variant-numeric:tabular-nums}
table.cm caption{text-align:start;font-weight:600;padding:0 0 8px}
table.cm th{font-size:11px;text-transform:uppercase;letter-spacing:.05em;color:var(--cm-muted);
  text-align:start;border-bottom:2px solid var(--cm-ink);padding:8px 10px}
table.cm td{border-bottom:1px solid var(--cm-line);padding:8px 10px;vertical-align:top}
table.cm .num{text-align:end;white-space:nowrap}
table.cm tfoot td{font-weight:700;border-top:2px solid var(--cm-ink);border-bottom:0}
table.cm tbody tr:hover{background:var(--cm-surface)}
@media print{ thead{display:table-header-group} tr{break-inside:avoid} }
</style>
<table class="cm">
  <caption>Top products, November 2026</caption>
  <thead><tr><th>Product</th><th class="num">Units</th><th class="num">Revenue (SAR)</th><th class="num">Share</th></tr></thead>
  <tbody>
    <tr><td>Oud Royal 100 ml</td><td class="num">412</td><td class="num">98,880</td><td class="num">24.0%</td></tr>
    <tr><td>Black Abaya Classic</td><td class="num">305</td><td class="num">76,250</td><td class="num">18.5%</td></tr>
  </tbody>
  <tfoot><tr><td>Total</td><td class="num">717</td><td class="num">175,130</td><td class="num">42.5%</td></tr></tfoot>
</table>
```

## Core moves
- Numbers align right (`text-align: end` so RTL flips correctly), text aligns start.
- Units go in the header, not in every cell: "Revenue (SAR)".
- Same decimals down a column. Money 0 or 2 decimals, percent 1 decimal.
- Max 7 columns on A4 portrait. More columns means landscape or split tables.
- Max 20 rows in the body of a report. Put full lists in an appendix or an Excel file.
- Sort by the column that answers the question, usually value descending.
- Thin horizontal rules only. No vertical lines, no full grid.
- `thead { display: table-header-group }` repeats headers on every printed page.

## Pitfalls
- Proportional digits make columns jagged. Always `tabular-nums`.
- Totals computed in the template disagree with source data after rounding. Compute totals from raw values, then round.
- Status cells using colour only. Add text: "High", "Medium", "Low".

## Done when
- [ ] Numbers right-aligned with consistent decimals.
- [ ] Headers carry units and repeat on each PDF page.
- [ ] Totals reconcile with source to the riyal.
