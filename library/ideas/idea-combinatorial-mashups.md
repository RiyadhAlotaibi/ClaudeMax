---
id: idea-combinatorial-mashups
title: Combinatorial mashups
category: ideas
tags: [mashup, combination, matrix, random-pairing]
summary: Create unexpected concepts by crossing two lists in a matrix and forcing a real product or service out of each cell.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Combinatorial mashups

**Use when:** you need volume and surprise quickly, for a hackathon, a content calendar or a product line.

## Quick start
```text
List A (things people do): 8 items
List B (formats, tech or places): 8 items
Make the 8 x 8 grid = 64 cells. Fill at least 20 cells with a one-line concept.
Rule: each cell must name a user and a moment.
Shuffle tip: python -c "import random;A=[...];B=[...];print(random.sample([(a,b) for a in A for b in B],12))"
```

## Example run
A: gahwa, padel, camping in the desert, Quran memorization, car modding, grandmother's recipes, falconry, wedding planning.
B: QR codes, voice notes, AR filter, subscription box, leaderboard, map, offline-first app, printed zine.
Cells:
- grandmother's recipes x voice notes: recipe cards with a QR that plays the grandmother explaining it in her own words. For families who lost an elder and want to keep her voice.
- camping x offline-first app: a desert trip planner that works without signal, sharing the convoy plan by Bluetooth around Rumah or the Empty Quarter edge.
- Quran memorization x leaderboard: rejected (status pressure on worship feels wrong) - a good reminder to check fit.
- falconry x map: a map of licensed vets and training grounds for falconers before the season.
Pick: the voice-recipe cards. Emotional, cheap to test with 10 families.

## Core moves
- Make lists from your audience's real life, not tech buzzwords only.
- Fill fast, judge later. 20 cells in 20 minutes.
- Explicitly reject cells that clash with values; that is part of the method.
- Re-run with a new List B each week for fresh combinations.

## Pitfalls
- Two lists of abstract nouns ("innovation x community"). Use concrete items.
- Keeping every cell. Most are noise; that is fine.
- Forgetting the user and moment in each cell.

## Done when
- [ ] 8x8 grid with 20+ filled cells.
- [ ] Each filled cell names a user and a moment.
- [ ] 1 to 3 picked with a reason and a test.
