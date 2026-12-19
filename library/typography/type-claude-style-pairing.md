---
id: type-claude-style-pairing
title: Claude-style type pairing with free look-alikes
category: typography
tags: [claude-style, serif, sans, source-serif-4, newsreader, inter, pairing]
summary: Recreate the warm serif plus clean sans feel of Claude's interface using free fonts like Source Serif 4, Newsreader and Inter.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Claude-style type pairing with free look-alikes

**Use when:** you want the calm, literary, human feel of Claude's interface (warm serif for reading, neutral sans for UI) in your own product, without using Anthropic's proprietary fonts or brand assets.

## Facts
- Claude's interface pairs a warm, bookish serif with a clean sans on an ivory background. The original faces are commercial and not free; do not copy them or the Claude logo.
- Free look-alikes:
  - Source Serif 4 (Frank Griesshammer): variable `opsz` 8 to 60, `wght` 200 to 900, with italics.
  - Newsreader (Production Type): variable `opsz` 6 to 72, `wght` 200 to 800, with italics.
  - Sans: Inter (`opsz` 14 to 32, `wght` 100 to 900) or Instrument Sans.

## Quick start
```html
<link href="https://fonts.googleapis.com/css2?family=Source+Serif+4:ital,opsz,wght@0,8..60,300..700;1,8..60,400&family=Inter:opsz,wght@14..32,400..600&display=swap" rel="stylesheet">
<style>
  :root { --bg:#F7F5EF; --ink:#1B1A17; --muted:#5E5D59; --accent:#C96F4A; }  /* warm, your own values */
  body { background:var(--bg); color:var(--ink); font: 400 17px/1.65 "Inter", "IBM Plex Sans Arabic", sans-serif; }
  .prose { font: 400 18px/1.7 "Source Serif 4", "Amiri", serif; font-optical-sizing: auto; }
  h1 { font: 500 44px/1.15 "Source Serif 4", serif; letter-spacing: -0.01em; }
</style>
```

## Core moves
- Serif for reading and headings, sans for UI chrome, buttons, labels and code-adjacent text.
- Turn on optical sizing (`font-optical-sizing: auto`) so the serif tightens at display sizes and opens at text sizes.
- Warm off-white background and near-black ink rather than pure #FFF and #000; one terracotta-like accent used sparingly.
- Moderate weights: 400 for text, 500 for headings; avoid heavy 800 to 900 for this calm look.
- Arabic equivalent: Amiri or Noto Naskh Arabic for reading, IBM Plex Sans Arabic for UI.
- Newsreader if you want a slightly more editorial, newspaper voice than Source Serif 4.

## Pitfalls
- Presenting a product as Claude or Anthropic by copying logo, name or exact brand colors. Fix: borrow the feel, keep your own identity.
- Serif in dense UI tables. Fix: tables and controls in the sans.
- Loading every axis and italic. Fix: request only the opsz and weight ranges in use.

## Done when
- [ ] Serif and sans roles are clearly separated.
- [ ] Optical sizing enabled and only used ranges loaded.
- [ ] Look is original enough not to imitate another brand.
