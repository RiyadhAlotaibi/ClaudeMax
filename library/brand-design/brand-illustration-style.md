---
id: brand-illustration-style
title: Illustration style guide
category: brand-design
tags: [illustration, style-guide, characters, palette, culture]
summary: Define an illustration style with fixed line, shape, color and character rules so every artist or AI output matches the brand.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Illustration style guide

**Use when:** a brand uses illustrations (empty states, onboarding, social posts, packaging) and needs them to look like one family.

## Quick start: the style card
Write these 8 rules and show 3 approved examples:
1. Line: none / 2 px uniform / variable brush.
2. Shapes: geometric, organic or mixed; corner radius family.
3. Palette: max 5 colors from the brand palette plus 1 skin-tone range.
4. Shading: flat, 2-tone (base + shadow at 15 percent darker), or grain texture.
5. Perspective: flat front, isometric 30 degree, or loose 3/4.
6. Characters: proportions (head = 1/6 of height), faces (dots, simple, detailed).
7. Backgrounds: none, single shape blob, or full scene.
8. Do not: list 5 things that are off-brand.

## Core moves
- Example palette (emerald family): #064E3B, #0F7B5F, #3CB88A, #A8E6CF, #FAF7F2 with skin tones #F1C9A5, #C68B59, #8D5524.
- Represent the real audience: Saudi and Gulf clothing (thobe, shemagh, abaya, hijab) drawn respectfully and accurately.
- Avoid depicting religious figures; keep holy sites out of commercial illustration.
- Build a reusable kit: 6 characters, 20 props, 5 background shapes, all as SVG components.
- Export SVG for web (under 30 KB each after svgo), PNG 2x for social.
- If AI helps, lock style with the same reference image and prompt block every time (see brand-ai-image-prompts), then clean up in vector.

## Pitfalls
- Each illustrator adds their own detail level. Fix: show a "too much / right / too little" comparison.
- Palette drift with extra colors. Fix: palette swatches file (`.ase` or Figma styles) is the only source.
- Hands and faces rendered inconsistently. Fix: provide a character sheet with front, side and 3/4 views.

## Done when
- [ ] Style card with 8 rules and 3 approved examples exists.
- [ ] Reusable SVG kit is organised and named.
- [ ] Cultural do and do not list is written and reviewed.
