---
id: type-rtl-bidi
title: RTL layout rules and bidi pitfalls
category: typography
tags: [rtl, bidi, dir, logical-properties, bdi, unicode-isolates, mirroring]
summary: Build right-to-left layouts with dir, logical CSS properties and bidi isolation, and fix mixed-direction text bugs.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# RTL layout rules and bidi pitfalls

**Use when:** building Arabic, Persian or Urdu interfaces, or any UI where Arabic and English text mix.

## Quick start
```html
<html lang="ar" dir="rtl">
<p>طلبك رقم <bdi>#A-1042</bdi> من <bdi>{{username}}</bdi></p>
<input type="email" dir="ltr">                      <!-- emails, URLs, codes stay LTR -->
<span dir="ltr">+966 50 000 0000</span>
<p dir="auto">{{user_comment}}</p>                  <!-- direction from first strong character -->
```
```css
.card { margin-inline-start: 16px; padding-inline: 24px; border-inline-start: 3px solid var(--cm-accent); }
.badge { inset-inline-end: 12px; }                  /* not right: 12px */
.icon-dir:dir(rtl) { transform: scaleX(-1); }       /* arrows, back, send */
```

## Core moves
- Set `dir="rtl"` on `<html>` (or a container), never fake it with `text-align: right`.
- Use logical properties everywhere: `margin-inline-*`, `padding-inline-*`, `inset-inline-*`, `border-start-start-radius`, `text-align: start`.
- Flexbox and grid follow `dir` automatically; avoid `flex-direction: row-reverse` hacks.
- Isolate user-generated or foreign-direction strings with `<bdi>` or `dir="auto"`; in plain text use Unicode isolates: RLI U+2067, LRI U+2066, FSI U+2068, closed by PDI U+2069.
- Mirror directional icons (back, next, reply, progress); do not mirror logos, media play, clocks, checkmarks, or images of real objects.
- Phone numbers, emails, URLs, code, and product SKUs stay LTR inside RTL text.
- Sliders, progress bars and carousels move right-to-left in RTL.

## Pitfalls
- Trailing punctuation jumping to the wrong side ("Hello!" shows "!Hello" in RTL). Fix: wrap the English in `<bdi>` or add LRM U+200E after it.
- Parentheses rendered mirrored or flipped in mixed strings. Fix: isolate the embedded run.
- Hard-coded `left`/`right` in CSS-in-JS and canvas math. Fix: logical properties, or compute from `getComputedStyle(el).direction`.
- Translating strings by concatenation ("Order " + id + " ready"). Fix: full messages with placeholders (see type-icu-plurals-arabic).

## Done when
- [ ] `dir` and `lang` set at the root and on mixed sections.
- [ ] No physical left/right in layout CSS.
- [ ] User content and numbers isolated; directional icons mirrored.
- [ ] Tested with long English names inside Arabic sentences.
