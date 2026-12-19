---
id: motion-performance
title: Animation performance
category: animation
tags: [performance, compositor, will-change, fps, jank, inp]
summary: Keep animations at 60 to 120 fps by animating transform and opacity, managing will-change and profiling jank.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Animation performance

**Use when:** animations stutter, scroll feels heavy, fans spin, or INP and CLS scores suffer after
adding motion.

## Quick start: the rules
```css
/* Cheap: compositor only */
.good { transition: transform 300ms, opacity 300ms; }
/* Expensive: layout or paint every frame */
.bad  { transition: width 300ms, top 300ms, box-shadow 300ms, filter 300ms; }

/* Animate shadows cheaply: fade a pseudo-element that already has the shadow */
.card { position: relative; }
.card::after { content: ""; position: absolute; inset: 0; border-radius: inherit; box-shadow: var(--cm-shadow);
  opacity: 0; transition: opacity 300ms var(--cm-ease); }
.card:hover::after { opacity: 1; }
```
```js
// Promote only while animating
el.style.willChange = "transform";
el.animate([{ transform: "translateY(20px)" }, { transform: "none" }], { duration: 600 })
  .finished.then(() => (el.style.willChange = "auto"));
```

## Core moves
- Animate `transform` and `opacity` (and `filter` sparingly). Everything else triggers layout or paint.
- Need width or height? Animate `scale` and counter-scale children, or use FLIP (GSAP Flip, Motion `layout`).
- `will-change: transform` only on elements about to animate, removed after. Permanent will-change on many elements wastes GPU memory.
- Batch DOM reads before writes. Reading `offsetHeight` after a style write forces synchronous layout (thrashing).
- Use `requestAnimationFrame` for JS animation, never `setInterval`, and stop loops when offscreen with IntersectionObserver.
- `content-visibility: auto` on long below-the-fold sections cuts initial render cost.
- Profile: DevTools Performance with 4x CPU throttle, then look for long tasks over 50 ms and purple Layout bars in frames.
- Rendering tab: enable Paint flashing and Layer borders to see what repaints.

## Pitfalls
- `filter: blur()` and `backdrop-filter` on large areas are paint-heavy. Use them on small or static layers.
- Animating `box-shadow` directly repaints every frame. Use the pseudo-element opacity trick above.
- Too many layers (hundreds of promoted elements) exhaust GPU memory on phones and cause flicker.
- Layout shift from late-loading fonts and images during entrances hurts CLS. Reserve space with `aspect-ratio` and `font-display: optional` or size-adjusted fallbacks.
- Heavy JS on pointermove degrades INP. Throttle to rAF and keep handlers under 2 ms.

## Done when
- [ ] Performance trace shows no frames over 16.7 ms during key animations on 4x throttle.
- [ ] No Layout or Paint in animation frames except intentional ones.
- [ ] `will-change` is temporary or limited to a handful of elements.
- [ ] Lighthouse CLS under 0.1 and INP under 200 ms.
