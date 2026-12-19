---
id: brand-presentation-deck
title: Presentation deck design
category: brand-design
tags: [slides, deck, pitch, pptx, keynote, 16x9]
summary: Design clear 16:9 decks with one idea per slide, a reusable master, readable type and RTL support for Arabic slides.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Presentation deck design

**Use when:** building a pitch deck, sales deck, report presentation or talk slides, in PowerPoint, Keynote, Google Slides or HTML.

## Quick start
- Canvas 1920 x 1080 (16:9). Margins 96 px. 12-column grid.
- Masters: title, section divider, one big statement, text + image, chart, quote, closing.
- Type: titles 56 to 72 px, body at least 28 px (about 18 pt in PowerPoint at 13.33 in width).

Pitch deck order (10 to 12 slides): problem, solution, product, market size, business model, traction, competition, team, financials, ask.

## Core moves
- One idea per slide; the title is a sentence that states the takeaway ("المبيعات تضاعفت في 6 أشهر").
- Charts: one highlighted series in the accent color, others grey, direct labels instead of legends.
- Use the house look: large Instrument Serif title with an italic accent word, Inter or IBM Plex Sans Arabic body, soft-dark or shop theme.
- Arabic slides: set paragraph direction to RTL (PowerPoint: Home, Paragraph, Right-to-left text direction) and mirror the layout, not the charts' time axis unless the audience expects it.
- python-pptx for generated decks; add RTL per paragraph by setting `rtl="1"` on `a:pPr`:
```python
p = shape.text_frame.paragraphs[0]
p._p.get_or_add_pPr().set("rtl", "1")
```
- Embed fonts (PowerPoint: File, Options, Save, Embed fonts) or export PDF for sharing.
- Speaker notes hold the details; slides hold the headline and the proof.

## Pitfalls
- Bullet walls of 8 lines. Fix: split into slides or turn into a diagram.
- Fonts substituted on the client's PC. Fix: embed fonts or send PDF.
- Animations on every element. Fix: one build per slide at most, 300 to 500 ms.

## Done when
- [ ] Every slide title is a takeaway sentence.
- [ ] Body text is at least 28 px and contrast passes 4.5:1.
- [ ] Master layouts are used, not manual positioning.
- [ ] PDF export matches the editable deck.
