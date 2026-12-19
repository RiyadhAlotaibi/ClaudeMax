---
id: motion-easing-curves
title: Easing curves
category: animation
tags: [easing, cubic-bezier, linear, timing-function, feel]
summary: Choose and tune easing curves, cubic-bezier values and linear() springs that make motion feel expensive.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Easing curves

**Use when:** motion feels robotic, cheap or sluggish, or you need a shared easing vocabulary for
a design system.

## Quick start
```css
:root {
  --cm-ease:        cubic-bezier(.2,.7,.2,1);    /* house default, soft decelerate */
  --cm-ease-out:    cubic-bezier(.16,1,.3,1);    /* expo out, luxury entrances */
  --cm-ease-in:     cubic-bezier(.7,0,.84,0);    /* exits only */
  --cm-ease-inout:  cubic-bezier(.65,0,.35,1);   /* moves across the screen */
  --cm-ease-back:   cubic-bezier(.34,1.56,.64,1);/* small overshoot for badges */
  --cm-spring: linear(0, .009, .035 2.1%, .141, .281 6.7%, .723 12.9%, .938 16.7%, 1.017,
    1.077 22.4%, 1.121, 1.149 28.1%, 1.159, 1.163 33%, 1.159, 1.136 39.3%, 1.039 49.1%,
    1.003 55.3%, .99 61.6%, .991 72.2%, 1 100%);
}
```

## Core moves
- Entering elements use ease-out (fast start, gentle stop). Leaving elements use ease-in. Moving elements use ease-in-out.
- Luxury feel comes from long tails: expo out `cubic-bezier(.16,1,.3,1)` over 700 to 1100 ms.
- Never use `linear` for movement. Keep it for opacity cross-fades, progress bars and scroll-linked motion.
- Overshoot (`y1` or `y2` above 1) suits small things like badges and toggles, never full panels or text blocks.
- `linear()` (Chrome 113+, Safari 17.2+, Firefox 112+) lets CSS play real spring and bounce curves. Generate one at linear-easing-generator.netlify.app.
- In GSAP the same curves are `power3.out`, `expo.out`, `back.out(1.4)`. In Motion use `[0.2, 0.7, 0.2, 1]`.
- Keep one token per intent in the design system and reference tokens, not raw numbers.

## Pitfalls
- `ease` (the browser default) is fine for color, but feels generic on movement. Replace it.
- Strong ease-in on entrances makes UI feel laggy because nothing moves for the first 100 ms.
- Overshoot on large surfaces causes visible wobble and nausea. Limit to elements under 120 px.
- A `linear()` curve without a fallback breaks older Safari. Declare a cubic-bezier first, then the `linear()` line.

## Recipe: test a curve
```js
el.animate([{ transform: 'translateX(0)' }, { transform: 'translateX(320px)' }],
  { duration: 900, easing: 'cubic-bezier(.16,1,.3,1)', fill: 'both' });
```

## Done when
- [ ] Every animation references an easing token, not a raw curve.
- [ ] Entrances use out curves, exits use in curves.
- [ ] Overshoot is limited to small elements.
- [ ] `linear()` usage has a cubic-bezier fallback above it.
