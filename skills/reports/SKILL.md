---
name: reports
description: Clean reports in the ClaudeMax house style - turn Markdown or JSON (test results, scans, sales, audits, research) into a beautiful self-contained HTML page and PDF with KPI cards, tables, call-outs, Arabic RTL support and 10 color themes. Use when the user wants a report, تقرير, summary, PDF, audit results or a printable document.
---

<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Reports

Script: `skills/reports/scripts/report.mjs` under the plugin root (two folders above this skill's base directory). Node 18 or newer, no packages needed.

```bash
node report.mjs report.md --theme shop --pdf
node report.mjs health.json --title "PC Health Report" --subtitle "Office PC" --theme night --pdf
node report.mjs sales.md --out sales.html --theme gold
```

- Input Markdown: headings, paragraphs, lists, task lists `- [x]`, tables, quotes, code, links. Special blocks:
  - a fenced block named `kpi` with one `Label: value` per line becomes KPI cards,
  - blocks named `note` and `warn` become call-outs.
- Input JSON (for example any ClaudeMax script with `-Json`): issues become a warning call-out, short values become KPI cards, longer text an overview table, arrays of objects become tables.
- Arabic content switches to right to left automatically, or force with `--lang ar`.
- `--pdf` prints with the installed Edge, Chrome or Brave in headless mode. No browser: open the HTML and print to PDF.
- Themes: shop, night, gold, royal-gold, rose, emerald, mint, grape, soft-dark, noir.

## Writing a good report

1. Start with the answer: a one paragraph summary and the three numbers that matter as KPI cards.
2. Then issues or findings, most important first, each with what to do.
3. Then the details in tables.
4. End with next steps as a task list.
5. Real numbers only. Mark estimates as estimates. Date the report.

Always open the result (or take a screenshot of it) before handing it over, and give the user the file path.

Library: `node <plugin-root>/scripts/library.mjs list reports` for 35 report types (audits, KPIs, test reports, incident reviews, investor updates and more).
