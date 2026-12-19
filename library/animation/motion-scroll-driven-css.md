---
id: motion-scroll-driven-css
title: Scroll-driven CSS animations
category: animation
tags: [scroll, animation-timeline, view-timeline, css, progress]
summary: Link animations to scroll with animation-timeline scroll() and view() in pure CSS, no JavaScript, off the main thread.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Scroll-driven CSS animations

**Use when:** you need reveal-on-scroll, reading progress bars or parallax and want it compositor
driven with zero JavaScript (Chrome 115+, Safari 26+, Firefox behind a flag).

## Quick start
```css
/* Reading progress bar */
.progress {
  position: fixed; inset: 0 0 auto 0; height: 3px; transform-origin: 0 50%;
  background: var(--cm-grad);
  animation: grow linear both;
  animation-timeline: scroll(root block);
}
@keyframes grow { from { transform: scaleX(0); } to { transform: scaleX(1); } }

/* Reveal each card as it enters the viewport */
.card {
  animation: reveal linear both;
  animation-timeline: view();
  animation-range: entry 0% cover 35%;
}
@keyframes reveal { from { opacity: 0; transform: translateY(40px) scale(.97); } to { opacity: 1; transform: none; } }

@supports not (animation-timeline: view()) { .card { animation: none; } }
```

## Core moves
- Write `animation-timeline` after the `animation` shorthand. The shorthand resets it to `auto`.
- `scroll()` tracks a scroller (whole page progress). `view()` tracks an element crossing the scrollport.
- Ranges: `entry`, `exit`, `cover`, `contain`. Common pairs: `entry 0% entry 100%` for fade-ins, `exit 0% exit 100%` for fade-outs.
- Use `linear` timing on scroll animations. Put easing in the keyframes with per-keyframe `animation-timing-function` if needed.
- Named timelines let a sibling drive another: `view-timeline: --hero block;` on the section, `animation-timeline: --hero;` on the child, with `timeline-scope: --hero` on a common ancestor.
- Parallax layer: `animation: drift linear both; animation-timeline: view(); @keyframes drift { to { transform: translateY(-20%); } }`.
- Polyfill for older browsers: `flackr/scroll-timeline` script, or fall back to static content.

## Pitfalls
- Without the `@supports` guard, unsupported browsers run the animation once on load. Guard it or set a static final state.
- Animating `height`, `top` or `background-position` on scroll loses compositor benefits. Stay on transform and opacity.
- `overflow: hidden` on an ancestor can create a new scroller and break `scroll()`. Use `overflow: clip`.
- Reveal-on-scroll that hides content makes it invisible to users who scroll fast to anchors. Keep ranges short.

## Done when
- [ ] The animation runs only from scroll position, with no JS listeners.
- [ ] Unsupported browsers show the final, readable state.
- [ ] Only transform and opacity are animated.
- [ ] Reduced motion users get static content (`animation: none`).
