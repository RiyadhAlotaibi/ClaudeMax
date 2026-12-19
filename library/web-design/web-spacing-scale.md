---
id: web-spacing-scale
title: Spacing scale
category: web-design
tags: [spacing, rhythm, whitespace, layout, tokens, sections]
summary: Use a 4 px based spacing scale with fluid section padding and a stack utility so layouts breathe like RiyadhShop without guesswork.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Spacing scale

**Use when:** setting margins, paddings and gaps for any house-style layout. White space is the main ingredient of the premium feel.

## Quick start
```css
:root {
  --sp-1: 4px;  --sp-2: 8px;  --sp-3: 12px; --sp-4: 16px; --sp-5: 20px; --sp-6: 24px;
  --sp-8: 32px; --sp-10: 40px; --sp-12: 48px; --sp-16: 64px; --sp-20: 80px; --sp-24: 96px; --sp-32: 128px;
  --section: clamp(64px, 10vw, 144px);       /* vertical padding of page sections */
  --gutter: clamp(16px, 4vw, 32px);           /* page side padding */
}
```

## Snippet
```css
.section { padding-block: var(--section); }
.section + .section.tight { padding-block-start: calc(var(--section) / 2); }
.container { width: min(100% - 2 * var(--gutter), 1240px); margin-inline: auto; }
/* stack: consistent vertical rhythm between children */
.stack { display: flex; flex-direction: column; gap: var(--stack, var(--sp-4)); }
.stack-lg { --stack: var(--sp-8); }
/* cluster: inline groups like buttons and tags */
.cluster { display: flex; flex-wrap: wrap; gap: var(--cluster, var(--sp-3)); align-items: center; }
/* heading to content spacing inside sections */
.section-head { display: grid; gap: var(--sp-4); margin-block-end: var(--sp-12); max-width: 640px; }
.section-head.center { margin-inline: auto; text-align: center; }
```
```html
<section class="section">
  <div class="container">
    <header class="section-head center"><p class="eyebrow">Why us</p><h2>Made with <em>care</em></h2></header>
    <div class="grid-auto">cards</div>
  </div>
</section>
```

## Rules of thumb
| Context | Value |
| --- | --- |
| Inside buttons (inline) | 14 to 30 px |
| Card padding | 20 to 28 px |
| Gap between cards | 20 to 28 px |
| Label to input | 6 px |
| Between form fields | 16 to 20 px |
| Heading to its paragraph | 12 to 16 px |
| Section heading to content | 40 to 56 px |
| Between page sections | 64 to 144 px (fluid) |

## Core moves
- Use only scale values; if you need 18 px, you probably need 16 or 20.
- Proximity: space inside a group is smaller than space between groups (at least 2x).
- Use `gap` on flex/grid parents instead of margins on children.
- Logical properties (`padding-block`, `margin-inline`) so RTL works with no overrides.
- When in doubt, add more space around hero and section headings, not inside cards.

## Pitfalls
- Equal spacing everywhere: hierarchy disappears. Vary by relationship.
- `margin-top` on the first child leaking out of the parent: use `gap` or `padding`.
- Tight sections on mobile: keep at least 64 px between sections.

## Done when
- [ ] No arbitrary pixel values outside the scale (grep `padding: [0-9]+px` for strays).
- [ ] Sections use `--section`, pages use the container.
- [ ] Spacing identical in LTR and RTL.
