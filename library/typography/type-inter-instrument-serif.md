---
id: type-inter-instrument-serif
title: Inter and Instrument Serif (house Latin pair)
category: typography
tags: [inter, instrument-serif, house-style, opentype-features, display, ui]
summary: Use the ClaudeMax Latin pair correctly: Inter for UI and text with useful OpenType features, Instrument Serif for big italic-accented headlines.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Inter and Instrument Serif

**Use when:** building anything in the ClaudeMax house style (RiyadhShop, ClaudeMax site): Inter for UI and body, Instrument Serif for large headlines with an italic accent word.

## Facts
- Inter (Rasmus Andersson): variable `opsz` 14 to 32 and `wght` 100 to 900, italics. Huge feature set.
- Instrument Serif (Rodrigo Fuenzalida, Jordan Egstad): condensed display serif, Regular 400 and Italic only.
- Both SIL Open Font License. Arabic partner: IBM Plex Sans Arabic.

## Quick start
```html
<link href="https://fonts.googleapis.com/css2?family=Inter:opsz,wght@14..32,100..900&family=Instrument+Serif:ital@0;1&display=swap" rel="stylesheet">
<style>
  body { font: 400 16px/1.6 "Inter", "IBM Plex Sans Arabic", sans-serif; font-optical-sizing: auto; }
  h1 { font: 400 clamp(48px, 8vw, 120px)/0.95 "Instrument Serif", serif; letter-spacing: -0.02em; }
  h1 em { font-style: italic; color: var(--cm-accent); }
  .num { font-feature-settings: "tnum", "zero"; }
  .ui  { font-feature-settings: "cv11", "ss01"; }  /* single-storey a, open digits */
</style>
<h1>Build <em>beautiful</em> things</h1>
```

## Core moves
- Instrument Serif only at 32 px and up; it is condensed and delicate. Never for body or buttons.
- One italic accent word per headline, colored with `--cm-accent`.
- Inter body 15 to 17 px, line height 1.5 to 1.65; headings in Inter 600 to 700 with letter-spacing -0.01 to -0.02 em.
- Useful Inter features: `tnum` tabular numbers, `zero` slashed zero, `case` case-sensitive punctuation, `ss02` disambiguation (Il1), `cv11` single-storey a.
- Inter opsz switches to its Display design at large sizes automatically with `font-optical-sizing: auto`.
- Bold Instrument Serif does not exist; for weight contrast change size, not weight.

## Pitfalls
- `font-weight: 700` on Instrument Serif, producing faux bold. Fix: keep 400.
- Instrument Serif for Arabic text (no Arabic glyphs). Fix: Arabic headlines use El Messiri, Amiri or IBM Plex Sans Arabic.
- Positive tracking on large Inter headings. Fix: slightly negative tracking at display sizes.

## Done when
- [ ] Instrument Serif used only for large headlines, never bolded.
- [ ] Inter features applied where useful (numbers, UI).
- [ ] Arabic text falls back to IBM Plex Sans Arabic.
