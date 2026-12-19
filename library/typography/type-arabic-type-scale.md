---
id: type-arabic-type-scale
title: Type scale and line height for Arabic
category: typography
tags: [type-scale, line-height, arabic, letter-spacing, clamp, readability]
summary: Set Arabic type sizes, line heights and spacing that read well, including fluid scales and rules Latin habits break.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Type scale and line height for Arabic

**Use when:** defining typography tokens for Arabic or bilingual products, or fixing Arabic text that looks small, cramped or clipped.

## Quick start (ratio 1.25, base 17 px)
```css
:root[lang="ar"] {
  --fs-body: 17px;  --lh-body: 1.8;
  --fs-sm: 15px;    --lh-sm: 1.7;
  --fs-h4: 21px;    --fs-h3: 27px;
  --fs-h2: clamp(28px, 2.4vw + 16px, 40px);
  --fs-h1: clamp(36px, 4vw + 16px, 64px);
  --lh-head: 1.35;
}
:root[lang="ar"] body { font-size: var(--fs-body); line-height: var(--lh-body); letter-spacing: 0; }
:root[lang="ar"] h1 { font-size: var(--fs-h1); line-height: var(--lh-head); }
```

## Core moves
- Arabic looks smaller than Latin at the same size; set body 1 to 2 px larger (17 to 18 px where Latin uses 16).
- Line height: body 1.7 to 1.9, headings 1.3 to 1.45, Nastaliq 2.2 to 2.4. Fully vocalised text needs the high end.
- Letter-spacing stays 0 for Arabic: tracking breaks the visual joins between letters. Use kashida or weight for emphasis instead.
- No uppercase or italic in Arabic; `text-transform` does nothing and synthetic italic slants letters badly.
- Line length: 50 to 80 characters (about 9 to 14 words); `max-width: 65ch` works as a start.
- Paragraph spacing about 0.8 to 1 em; avoid first-line indents in UI.
- Mobile minimum: 15 px for secondary text, 16 to 17 px for reading.
- Use `text-wrap: balance` on headings and `text-wrap: pretty` on paragraphs where supported.

## Pitfalls
- Reusing Latin line height 1.4 for Arabic body, clipping marks. Fix: 1.7 minimum.
- Applying `letter-spacing: .1em` to "uppercase-style" Arabic labels. Fix: remove it under `:lang(ar)`.
- Fixed heights on buttons cutting descenders. Fix: padding-based heights.

## Done when
- [ ] Arabic tokens defined separately from Latin ones.
- [ ] No clipped dots or harakat at any size.
- [ ] Letter-spacing zero for all Arabic text.
