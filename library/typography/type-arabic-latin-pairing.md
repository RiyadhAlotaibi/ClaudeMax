---
id: type-arabic-latin-pairing
title: Pairing Arabic and Latin fonts
category: typography
tags: [pairing, bilingual, arabic, latin, font-stack, unicode-range]
summary: Pair Arabic and Latin typefaces that match in weight, rhythm and size, and wire them so each script uses its own font.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Pairing Arabic and Latin fonts

**Use when:** a page, app, logo or document mixes Arabic and English and both must look like one design.

## Proven pairs
| Arabic | Latin | Feel |
| --- | --- | --- |
| IBM Plex Sans Arabic | IBM Plex Sans or Inter | neutral, corporate, house default |
| Noto Kufi Arabic | Noto Sans | broad coverage, system-like |
| Reem Kufi | Josefin Sans (its own Latin source) | geometric, fashion, display |
| Cairo | Titillium Web (its own Latin source) | modern, technical |
| Alexandria | Montserrat | geometric, bold headlines |
| Readex Pro | Lexend | readability-focused UI |
| Amiri | Source Serif 4 or Newsreader | bookish, formal |
| Tajawal or Almarai | Inter | clean, friendly product UI |

## Quick start
Put the Latin font first: it has no Arabic glyphs, so Arabic falls through to the Arabic font and each script gets its best face.
```css
body { font-family: "Inter", "IBM Plex Sans Arabic", system-ui, sans-serif; }
```
Or build one family from two files with `unicode-range` and balance sizes:
```css
@font-face { font-family:"CM Text"; src:url(/f/plex-arabic.woff2) format("woff2");
  unicode-range: U+0600-06FF, U+0750-077F, U+08A0-08FF, U+FB50-FDFF, U+FE70-FEFF; size-adjust: 108%; }
@font-face { font-family:"CM Text"; src:url(/f/inter.woff2) format("woff2"); unicode-range: U+0000-024F; }
```

## Core moves
- Match by structure: geometric Kufi with geometric sans, Naskh with serif, humanist sans with humanist sans.
- Balance visual size, not point size: Arabic usually needs 5 to 15 percent larger to look equal; tune with `size-adjust`.
- Match weight by stroke thickness at the same visual size; Arabic Regular often pairs with Latin Light or Regular.
- Align on the baseline; use the same line height for the paragraph and let Arabic set the minimum (1.6+).
- Superfamilies that ship both scripts (IBM Plex, Noto, Readex) are the safest choice.
- In logos, align by the main horizontal stroke of the Arabic with the Latin x-height or cap height, judged by eye.

## Pitfalls
- Arabic font first in the stack, so its (often weaker) Latin is used for English. Fix: Latin font first, or `unicode-range`.
- Pairing a calligraphic Arabic with a geometric Latin. Fix: match construction and contrast.
- Different weights mapped by name (both "Bold") that look unequal. Fix: compare stroke widths visually.

## Done when
- [ ] Each script renders in its intended font (check DevTools, Rendered Fonts).
- [ ] Mixed lines look equal in size and weight.
- [ ] Line height works for the Arabic text.
