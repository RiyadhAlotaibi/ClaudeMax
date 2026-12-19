---
id: motion-reduced-motion
title: Reduced motion and accessible animation
category: animation
tags: [accessibility, prefers-reduced-motion, wcag, vestibular, a11y]
summary: Respect prefers-reduced-motion across CSS, GSAP, Motion and React Native while keeping meaning and polish.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Reduced motion and accessible animation

**Use when:** any project ships animation. Users with vestibular disorders, migraines or
attention issues enable Reduce Motion in their OS, and WCAG 2.3.3 asks you to honor it.

## Quick start
```css
/* Global safety net */
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: .01ms !important; animation-iteration-count: 1 !important;
    transition-duration: .01ms !important; scroll-behavior: auto !important;
  }
}
/* Better: opt-in motion */
@media (prefers-reduced-motion: no-preference) {
  .reveal { animation: rise 800ms var(--cm-ease) both; }
}
```
```js
const reduce = matchMedia("(prefers-reduced-motion: reduce)");
// GSAP
gsap.matchMedia().add({ full: "(prefers-reduced-motion: no-preference)", calm: "(prefers-reduced-motion: reduce)" }, ctx => {
  const { full } = ctx.conditions;
  gsap.from(".hero-title", { y: full ? 40 : 0, opacity: 0, duration: full ? 1 : 0.3 });
});
reduce.addEventListener("change", () => location.reload());   // or re-init animations
```
React and Motion: `<MotionConfig reducedMotion="user">`. React Native Reanimated: `useReducedMotion()` and `ReduceMotion.System` on animations.

## Core moves
- Reduced does not mean none. Replace movement (translate, scale, parallax, zoom) with opacity fades of 150 to 300 ms.
- Always remove: parallax, auto-playing loops, scroll-jacking, large zooms, spinning, flashing.
- Keep: color changes, focus rings, small opacity fades, progress indicators.
- Auto-playing content over 5 s needs a pause control (WCAG 2.2.2) even without the preference.
- Never flash more than 3 times per second (WCAG 2.3.1).
- Provide an in-site toggle that sets `data-motion="reduce"` on `<html>` and mirror the media query rules to it.
- Videos: do not autoplay hero video for reduced motion, show the poster with a play button.

## Pitfalls
- The global `!important` net breaks JS animations that wait for `animationend` with long durations. Test flows that depend on events.
- Hiding content with `opacity: 0` until an animation runs leaves it invisible when animation is disabled. Make the final state the default.
- Only checking the preference once at load ignores live changes. Listen for `change`.
- Testing only in Chrome: also toggle Reduce Motion in iOS and macOS settings and test Safari.

## Done when
- [ ] With Reduce Motion on, no element translates, scales or parallaxes more than a few pixels.
- [ ] All content is visible and usable with animations disabled.
- [ ] Loops and autoplay have pause controls.
- [ ] Tested via DevTools Rendering, "Emulate CSS prefers-reduced-motion".
