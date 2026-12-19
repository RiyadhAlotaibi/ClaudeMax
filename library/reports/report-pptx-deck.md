---
id: report-pptx-deck
title: PowerPoint Decks with python-pptx
category: reports
tags: [powerpoint, pptx, python-pptx, slides, charts, presentation]
summary: Build data-driven PowerPoint decks with python-pptx: title slides, KPI slides, native editable charts and speaker notes.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# PowerPoint Decks with python-pptx

**Use when:** results must be presented in a meeting or the client expects editable slides with native charts.

## Quick start
Install (ask first): `pip install python-pptx`
```python
from pptx import Presentation
from pptx.util import Inches, Pt
from pptx.dml.color import RGBColor
from pptx.chart.data import CategoryChartData
from pptx.enum.chart import XL_CHART_TYPE, XL_LEGEND_POSITION

BRONZE, INK, MUTED = RGBColor(0xB0,0x7A,0x45), RGBColor(0x1A,0x17,0x14), RGBColor(0x6F,0x66,0x5C)
prs = Presentation(); prs.slide_width, prs.slide_height = Inches(13.333), Inches(7.5)   # 16:9
blank = prs.slide_layouts[6]

def text(slide, s, x, y, w, h, size=18, color=INK, bold=False, font="Inter"):
    tb = slide.shapes.add_textbox(Inches(x), Inches(y), Inches(w), Inches(h))
    r = tb.text_frame.paragraphs[0].add_run(); r.text = s
    r.font.size, r.font.bold, r.font.name = Pt(size), bold, font; r.font.color.rgb = color
    tb.text_frame.word_wrap = True; return tb

s = prs.slides.add_slide(blank)
text(s, "November 2026", 0.8, 0.6, 6, 0.5, 14, MUTED)
text(s, "Revenue up 18%, returns need a fix", 0.8, 1.2, 11.5, 1.6, 44, INK, font="Instrument Serif")

s = prs.slides.add_slide(blank)
text(s, "Riyadh drives half of revenue", 0.8, 0.5, 11.5, 0.8, 30, INK, font="Instrument Serif")
cd = CategoryChartData(); cd.categories = ["Dammam","Makkah","Jeddah","Riyadh"]
cd.add_series("Revenue (SAR)", (38000, 52000, 97000, 190000))
ch = s.shapes.add_chart(XL_CHART_TYPE.BAR_CLUSTERED, Inches(0.8), Inches(1.5), Inches(11.5), Inches(5.3), cd).chart
ch.has_legend = False
ch.plots[0].series[0].format.fill.solid(); ch.plots[0].series[0].format.fill.fore_color.rgb = BRONZE
ch.plots[0].has_data_labels = True; ch.plots[0].data_labels.number_format = '#,##0'
ch.plots[0].data_labels.number_format_is_linked = False
s.notes_slide.notes_text_frame.text = "Riyadh 46% share. Jeddah grew fastest, +31% MoM."
prs.save("november-review.pptx")
```

## Core moves
- One message per slide, written as the slide title. Aim for 10 slides or fewer for a 20 minute meeting.
- Native charts (`add_chart`) stay editable in PowerPoint. Use images only for chart types PowerPoint lacks.
- Typography: titles 30 to 44 pt, body 18 pt minimum, no more than 6 lines per slide.
- Start from a branded `.pptx` template: `Presentation("claudemax-template.pptx")` and use its layouts.
- Put detail in speaker notes, not on the slide.
- Convert to PDF (ask first): `soffice --headless --convert-to pdf november-review.pptx`.

## Pitfalls
- Default `Presentation()` is 4:3. Set 16:9 dimensions as above.
- Fonts not installed on the presenter's machine get replaced. Use common fonts or embed via PowerPoint.
- Text boxes do not auto-shrink in python-pptx. Keep text short or set sizes explicitly.

## Done when
- [ ] Every slide title states a finding.
- [ ] Charts are native and editable.
- [ ] Deck is 16:9 and opens without font substitution warnings.
