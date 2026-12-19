---
id: brand-arabic-calligraphic-logo
title: Arabic calligraphic logos
category: brand-design
tags: [arabic, calligraphy, thuluth, diwani, kufi, ruqaa, logo]
summary: Design Arabic calligraphic logos by matching script style to brand personality, then vectorizing and checking letterforms properly.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Arabic calligraphic logos

**Use when:** a brand wants its Arabic name as the hero of the logo, written in a traditional or modern calligraphic style.

## Quick start
1. Pick the script from the personality table below.
2. Set the name in a reference font (Aref Ruqaa, Amiri, Reem Kufi) to study joins and proportions.
3. Sketch 5 compositions by hand or with a broad nib at 30 degrees, scan at 600 dpi.
4. Vectorize, then rebuild curves by hand with few nodes.

```bash
# vectorize a clean black-on-white scan (ask first: installs vtracer)
pip install vtracer
vtracer --input name-scan.png --output name.svg --colormode binary --filter_speckle 8 --corner_threshold 60
```

## Script by personality
| Script | Feels | Good for |
| --- | --- | --- |
| Thuluth | prestigious, ceremonial | perfume, real estate, institutions |
| Diwani | royal, ornate, flowing | invitations, luxury gifts, sweets |
| Ruqaa | fast, friendly, handwritten | cafes, street food, casual retail |
| Kufi | geometric, modern, solid | tech, architecture, sport |
| Square Kufi | grid, pixel-like, iconic | app icons, stamps, patterns |
| Naskh | clear, trustworthy | clinics, education, law firms |

## Core moves
- Respect the letter rules: non-connecting letters (ا د ذ ر ز و) never join to the next letter.
- Keep the dots (i'jam) in their correct count and side; a missing dot changes the word.
- Diacritics only if they add beauty and stay correct; wrong harakat is worse than none.
- Build a Latin companion wordmark in a weight that matches the Arabic stroke contrast.
- Square Kufi: draw on a 1:1 grid where stroke = gap, so it tiles and stays crisp at small sizes.
- Simplify for the icon version: Diwani and Thuluth logos need a mark-only fallback (first letter or a seal).

## Pitfalls
- Using a font as the logo with no changes. Fix: customise at least the key ligature and terminal shapes, and check the font license allows logo use.
- Stretching letters to fill a box. Fix: use kashida on the right letters (see type-kashida-justification), never horizontal scaling.
- Decorative layers hiding the word. Fix: a native reader must read it in under 2 seconds.
- Auto-traced SVG with hundreds of nodes. Fix: redraw main curves with 4 to 8 nodes each.

## Done when
- [ ] Native Arabic readers read the name correctly and quickly.
- [ ] Dots, joins and harakat are verified letter by letter.
- [ ] SVG is hand-cleaned and works at 32 px with a mark-only fallback.
- [ ] Latin lockup and Arabic-only versions both exist.
