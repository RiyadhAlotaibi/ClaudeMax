---
id: motion-landing-choreography
title: Landing page choreography
category: animation
tags: [landing-page, choreography, gsap, scroll, storytelling, plan]
summary: Plan and build the full motion script of a landing page from loader to footer, section by section, with one coherent system.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Landing page choreography

**Use when:** building a full landing page (store launch, product, app) and the motion must feel
like one directed piece rather than random effects per section.

## Quick start: motion script
```text
Section        Trigger           Motion                                   Playbook
Loader         page load         logo draw 900ms, fade out 300ms          motion-svg-path-draw
Hero           fonts ready       mesh bg, word reveal, CTA scale-in       motion-arabic-word-reveal
Logos strip    always            marquee 50px/s, pause on hover           motion-marquee
Features       scroll 80%        staggered cards, 3D tilt on hover        motion-staggered-grid
Story          scroll, pinned    phone pinned, 3 steps scrubbed           motion-gsap-scrolltrigger-pin
Stats          60% visible       counters expo out 1.8s                   motion-number-counter
Testimonials   scroll            two marquees opposite directions         motion-marquee
CTA band       scroll 70%        gold shimmer headline, magnetic button   motion-gold-shimmer
Footer         none              static, calm                             -
```

## Skeleton
```js
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);

const mm = gsap.matchMedia();
mm.add({ motion: "(prefers-reduced-motion: no-preference)", desktop: "(min-width: 900px)" }, ctx => {
  const { motion, desktop } = ctx.conditions;
  if (!motion) return;                                // final states are the CSS default
  gsap.defaults({ ease: "expo.out", duration: 0.9 });
  heroIn();                                           // timeline from motion-gsap-timelines
  gsap.utils.toArray("[data-reveal]").forEach(el => gsap.from(el, {
    y: 24, autoAlpha: 0, scrollTrigger: { trigger: el, start: "top 85%", once: true } }));
  if (desktop) storyPin();                            // pin only on desktop
});
document.fonts.ready.then(() => ScrollTrigger.refresh());
```

## Core moves
- Write the motion script table before code. Each section gets one idea, one trigger, one playbook.
- Share a single easing family and timing scale (motion-luxury-timing) across all sections.
- Alternate intensity: loud hero, quiet features, one pinned story, quiet stats, warm CTA. Constant spectacle is tiring.
- Direction consistency: elements rise from below on LTR and RTL alike, horizontal slides follow reading direction.
- Load order: CSS final states first, then JS adds `from` animations. No content depends on JS to become visible.
- Budget: under 60 KB of animation JS gzipped (GSAP core plus ScrollTrigger is about 45 KB).
- Mobile variant: drop pinning and 3D tilt, keep reveals and counters.

## Pitfalls
- Every element fading up on scroll makes the page feel slow to read. Reveal groups, not paragraphs.
- Mixing GSAP, Motion and CSS scroll timelines on the same elements causes conflicts. One owner per element.
- Forgetting `ScrollTrigger.refresh()` after fonts and images load misplaces triggers.
- Loaders longer than 1.5 s lose visitors. Show the loader only when assets really take time.

## Done when
- [ ] Motion script table exists in the project docs.
- [ ] Lighthouse performance 90 plus on mobile with animations on.
- [ ] Reduced motion and no-JS show the complete page.
- [ ] Every section follows the shared easing and timing tokens.
