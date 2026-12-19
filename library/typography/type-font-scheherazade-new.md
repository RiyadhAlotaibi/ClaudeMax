---
id: type-font-scheherazade-new
title: Scheherazade New
category: typography
tags: [scheherazade-new, sil, naskh, arabic, multilingual, free-font, ofl]
summary: Use SIL's Scheherazade New for Naskh text that needs wide language coverage, clear vowels and reliable rendering of rare letters.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Scheherazade New

**Use when:** text covers Arabic plus other languages written in Arabic script (Kurdish, Sindhi, Uyghur, Pashto and many more), or needs very clear vocalisation for learners.

## Facts
- Publisher: SIL International. Traditional Naskh style.
- Weights: Regular 400, Medium 500, SemiBold 600, Bold 700 (static files, not variable).
- Broad Unicode Arabic coverage including Arabic Supplement and Extended blocks. Includes Latin.
- License: SIL Open Font License. Ships Graphite and OpenType features with character variants.

## Quick start
```html
<link href="https://fonts.googleapis.com/css2?family=Scheherazade+New:wght@400;700&display=swap" rel="stylesheet">
<p lang="ar" style="font:400 24px/2 'Scheherazade New', serif">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</p>
```

## Core moves
- Set large: 22 to 26 px on screen for body; the design has a small x-height-like core.
- Line height 1.9 to 2.1, especially with full harakat.
- Use it for educational and children's content where every vowel mark must be clear.
- Character variants exist for regional letter shapes; check SIL's font documentation for feature tags (`cv` features) before enabling.
- For Urdu, prefer Nastaliq (Noto Nastaliq Urdu); for Kashmiri or Sindhi, Scheherazade New is a good Naskh choice.
- Download from SIL directly if you need the latest version and documentation.

## Pitfalls
- Setting it at 16 px like a Latin font. Fix: 22 px+ for reading.
- Assuming all features are on. Fix: test regional variants with `font-feature-settings` and `lang` attributes.
- Mixing with a heavy sans for headings that dwarfs it. Fix: use its Bold or a light Kufi for headings.

## Done when
- [ ] Size and line height tuned for vocalised text.
- [ ] Regional letter forms checked with native readers.
- [ ] Correct `lang` attribute set on the content.
