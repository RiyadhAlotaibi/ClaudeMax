---
id: type-font-amiri
title: Amiri
category: typography
tags: [amiri, naskh, arabic, serif, books, quran, free-font, ofl]
summary: Use Amiri, the classical Naskh typeface after the Bulaq press style, for books, formal documents, certificates and Quranic text.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Amiri

**Use when:** you need beautiful, traditional Naskh for long reading, formal letters, religious content, certificates or editorial design.

## Facts
- Designers: Khaled Hosny, Sebastian Kosch. Inspired by the Bulaq (Amiria) press Naskh type of early 20th-century Cairo.
- Styles: Regular 400, Bold 700, Italic and Bold Italic (slanted Arabic, use with care). Includes Latin.
- Amiri Quran: a separate family (400) tuned for fully vocalised Quranic text with Quranic marks.
- License: SIL Open Font License.

## Quick start
```css
@import url("https://fonts.googleapis.com/css2?family=Amiri:ital,wght@0,400;0,700;1,400&display=swap");
article[lang="ar"] { font: 400 20px/1.9 "Amiri", serif; text-align: justify; }
```

## Core moves
- Body size 18 to 22 px on screen, 12 to 14 pt in print; Amiri looks small for its size, so go larger than a sans.
- Line height 1.8 to 2.0 to make room for harakat and tall ascenders.
- Rich ligatures (like لله and the lam-alef forms) are on by default through OpenType; keep `font-feature-settings` default.
- Pair with Source Serif 4 or Newsreader for Latin, or keep Amiri's own Latin for a uniform look.
- Use Amiri Quran with Uthmani text sources only; do not retype verses by hand.
- Great for certificates, wedding cards and formal headers in Bold at 32 px+.

## Pitfalls
- Using Amiri at 14 px in dense UI. Fix: UI uses IBM Plex Sans Arabic or Tajawal, Amiri for reading and display.
- Clipped diacritics in tight containers. Fix: avoid `overflow:hidden` with line-height below 1.7.
- Italic used as emphasis in Arabic. Fix: emphasise with Bold or color; Arabic has no italic tradition.

## Done when
- [ ] Line height at least 1.8 with no clipped marks.
- [ ] Quranic text uses Amiri Quran and a verified text source.
- [ ] Emphasis done with weight or color, not italic.
