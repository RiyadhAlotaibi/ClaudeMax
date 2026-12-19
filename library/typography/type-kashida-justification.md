---
id: type-kashida-justification
title: Kashida and Arabic justification
category: typography
tags: [kashida, tatweel, justification, arabic, indesign, css]
summary: Justify Arabic text properly with kashida rules in layout apps, safe CSS defaults, and why tatweel never belongs in stored text.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Kashida and Arabic justification

**Use when:** justifying Arabic paragraphs for print or web, or elongating words in titles and logos.

## Basics
- Kashida (تطويل) lengthens the connection between letters instead of widening spaces. The character form is tatweel ـ U+0640.
- Good justification mixes kashida and space adjustments, placed by rules, not randomly.

## Quick start (web)
```css
.article[lang="ar"] { text-align: justify; text-justify: inter-word; hyphens: none; }
/* text-justify: kashida is not supported by current browsers; they justify Arabic with spaces */
```
For a title that needs elongation, design it as SVG or use a font with stylistic elongated forms; do not type tatweel into stored content.
```python
import re
clean = re.sub("\u0640", "", text)   # strip tatweel before saving or indexing
```

## Kashida placement rules
- Only between two connected letters; never after non-connectors (ا د ذ ر ز و ة) or at word ends.
- Prefer, in order: after initial seen/sad (س ص), before final letters like ي ى ة, between baa-like letters (ب ت ث ن) and following letters.
- One kashida per word, in the last eligible position of the word, and spread across the line, not stacked in one word.
- Not inside lam-alef (لا) ligatures.

## Core moves
- InDesign (and Illustrator) with the World-Ready Paragraph Composer: Paragraph panel, Justification, Insert Kashida (Default, Short, Medium, Long, Stylistic). Set word spacing range around 80 to 133 percent.
- LibreOffice applies kashida justification automatically for Arabic when the font supports it.
- Web: plain `text-align: justify` with medium line lengths (60 to 70 characters) to avoid rivers.
- Short lines (under about 40 characters) look better ragged (`text-align: start`).
- For logos and titles, adjust stroke lengths in the vector artwork, keeping natural proportions.

## Pitfalls
- Tatweel typed into product names, breaking search ("مـحـمـد" does not match "محمد"). Fix: strip U+0640 in data and search.
- Kashida after non-connecting letters looks broken. Fix: follow the rules above.
- Justified narrow mobile columns with big gaps. Fix: ragged alignment on narrow screens.

## Done when
- [ ] No tatweel stored in data or search indexes.
- [ ] Print layouts use the app's kashida justification with sane spacing.
- [ ] Web text justified only where line length supports it.
