---
id: report-bilingual
title: Bilingual Arabic and English Reports
category: reports
tags: [bilingual, arabic, english, i18n, rtl, layout]
summary: Lay out Arabic and English in one report, side by side or as mirrored sections, from a single data source and string table.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Bilingual Arabic and English Reports

**Use when:** the audience mixes Arabic and English readers, or a Saudi entity requires Arabic with an English copy (invoices, government, board packs).

## Quick start
```python
import json
from jinja2 import Template
S = {"title": {"ar": "تقرير المبيعات", "en": "Sales report"},
     "rev":   {"ar": "الإيرادات", "en": "Revenue"}}
data = {"rev": 412300}
tpl = Template(open("bilingual.html.j2", encoding="utf-8").read())
open("report.html", "w", encoding="utf-8").write(tpl.render(S=S, d=data))
```
```html
<style>
.pair{display:grid;grid-template-columns:1fr 1fr;gap:28px}
.pair > [lang=ar]{direction:rtl;font-family:"IBM Plex Sans Arabic";line-height:1.9}
.pair > [lang=en]{direction:ltr;font-family:Inter;line-height:1.6}
</style>
<div class="pair">
  <section lang="en"><h1>{{ S.title.en }}</h1><p>{{ S.rev.en }}: SAR {{ "{:,}".format(d.rev) }}</p></section>
  <section lang="ar"><h1>{{ S.title.ar }}</h1><p>{{ S.rev.ar }}: <bdi>{{ "{:,}".format(d.rev) }}</bdi> ريال</p></section>
</div>
```

## Core moves
- Pick a layout: side by side columns for short documents and invoices; mirrored sections (Arabic first, English after) for long reports.
- One data source, one string table. Never retype numbers into the second language.
- Every block carries `lang` and `dir`. Screen readers and hyphenation depend on it.
- English column on the left, Arabic on the right, matching reading start for each language.
- Keep both columns the same height per row: build rows as pairs (grid rows), not two long independent columns.
- Charts: one chart with bilingual title "الإيرادات / Revenue", or two copies with mirrored axes.
- Tables: header cells carry both labels on two lines; numbers appear once.
- For Word use a two-column table without borders, each cell with its own paragraph direction.

## Pitfalls
- Machine-translated Arabic headings read stiffly. Have a native speaker check the string table once and reuse it.
- Arabic text is usually 20 to 30% shorter than English. Do not size columns by the Arabic text.
- Mixed `dir` inside one paragraph causes punctuation to jump. Use separate elements per language.

## Done when
- [ ] Each language block has correct `lang` and `dir`.
- [ ] All numbers come from the same variables.
- [ ] Rows stay aligned across the two languages in the PDF.
