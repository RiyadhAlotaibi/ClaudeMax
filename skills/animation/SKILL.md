---
name: animation
description: Luxury motion for the web and apps - smooth reveals, staggered headlines, flowing gradients, moving waves, gold shimmer, parallax, scroll-driven scenes, page transitions, magnetic buttons, number count-ups and 3D tilt, using CSS, View Transitions, GSAP or Motion, always smooth and accessible. Use when the user wants animation, حركة, انيميشن, motion, effects, or a page to feel alive and premium.
---

<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Luxury motion

## Principles

1. Slow in, soft out: durations 500 to 900 ms for entrances, 150 to 250 ms for hover; ease `cubic-bezier(.16,1,.3,1)` or `cubic-bezier(.2,.7,.2,1)`. No linear moves, no bounces on premium brands.
2. One hero moment per screen. Everything else supports it quietly.
3. Stagger 60 to 90 ms between siblings; reveal at most 6 to 8 items in a cascade.
4. Move only `transform` and `opacity` (and `filter` sparingly). Never animate width, height, top or left.
5. Respect `prefers-reduced-motion`: show the final state at once.
6. Motion must mean something: guide the eye, show cause and effect, confirm an action.

## Ready pieces (ClaudeMax design system)

`.cm-reveal`, `.cm-stagger`, `.cm-flow`, `.cm-mesh`, `.cm-wave.is-moving`, `.cm-shimmer`, `.cm-btn-gold`, `.cm-float`, `.cm-magnetic`, `data-count`, and theme changes through View Transitions. See `claudemax:design-system`.

## Recipes

- Headline by words: split into spans, each with `--i`, `transform: translateY(110%)` inside an `overflow: hidden` line, reveal with a stagger. For Arabic split by words, never by letters (letters must stay joined).
- Gold shimmer: a 250 percent wide gradient clipped to text, moving `background-position` over 5 s.
- Scroll-driven without JavaScript: `animation-timeline: view()` with `animation-range: entry 0% cover 40%`; add a fallback with IntersectionObserver for browsers without support.
- Parallax: move layers at 0.2 to 0.6 of scroll speed with `transform: translate3d`, in a `requestAnimationFrame` loop or a scroll timeline.
- Page transitions: same-document `document.startViewTransition`, cross-document `@view-transition { navigation: auto; }` with named elements for shared images.
- 3D tilt card: pointer position to `rotateX` and `rotateY` within 6 degrees, a moving radial highlight, reset on leave.
- Pinned story sections and complex timelines: GSAP with ScrollTrigger (free for all uses). In React use Motion (`motion/react`) for layout and presence animations.
- Number count-up: ease out quartic over 1.2 to 1.6 s, formatted with `Intl.NumberFormat` (Arabic digits if the page uses them).
- Loading: skeleton shimmer instead of spinners; content fades in, never pops.

## Performance check

Open the page, record a performance trace or watch the FPS meter while scrolling, stay at 60 fps on a mid phone. Use `will-change` only during the animation. Pause off-screen loops with IntersectionObserver.

Library: `node <plugin-root>/scripts/library.mjs list animation` for 40 motion playbooks.
