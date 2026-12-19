---
id: type-font-alkalami
title: Alkalami (West African Kano style)
category: typography
tags: [alkalami, sil, kano, west-africa, ajami, maghribi-alternative, ofl]
summary: Use SIL's Alkalami for West African Kano-style Arabic script, and as an honest free option when a rounded Maghribi-like feel is wanted.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Alkalami

**Use when:** text is in a West African Arabic-script (Ajami) language such as Hausa or Kanuri, or you need a free font with a rounded, hand-penned African Arabic character for a heritage design.

## Facts
- Publisher: SIL International. Based on the Kano calligraphic style used in Nigeria and Niger.
- Single weight: Regular 400. Subsets: Arabic, Latin, Latin Extended.
- License: SIL Open Font License. Documentation and source on SIL's site.

## Quick start
```html
<link href="https://fonts.googleapis.com/css2?family=Alkalami&display=swap" rel="stylesheet">
<p lang="ha-Arab" style="font:400 28px/2.2 'Alkalami', serif">بِسْمِ اللَّهِ</p>
```

## Maghribi note
- True Maghribi (North African) script has its own letter rules: fa with one dot below and qaf with one dot above, round open bowls and long sweeping tails.
- There is no widely used Maghribi family on Google Fonts. For a real Maghribi logo or title, commission a calligrapher or license a professional Maghribi font.
- Alkalami belongs to the related West African family of styles; it gives a rounded, pen-made look but uses its own conventions, so do not label it "Maghribi" to clients.

## Core moves
- Set large: 24 to 32 px on screen; it has heavy strokes and wide forms.
- Line height 2.0 to 2.4; marks and tails need room.
- Set the correct `lang` (for example `ha-Arab`) so localized forms apply.
- Pair with a quiet Naskh or sans for supporting text.
- Verify rendering in the target app; SIL fonts rely on OpenType features that older tools may not apply.

## Pitfalls
- Using it as standard Arabic body text in Gulf products. Fix: it is a regional style; use Naskh or sans for general Arabic.
- Promising a "Maghribi font" with a non-Maghribi face. Fix: explain the difference and offer custom lettering.
- Small sizes where heavy strokes fill in. Fix: 24 px minimum on screen.

## Done when
- [ ] Use case is West African text or a consciously chosen heritage look.
- [ ] Size and line height tuned for its proportions.
- [ ] Client understands the Maghribi vs Kano style difference.
