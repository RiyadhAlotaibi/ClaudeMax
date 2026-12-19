---
id: motion-gsap-scrolltrigger-pin
title: GSAP ScrollTrigger pinning
category: animation
tags: [gsap, scrolltrigger, pin, scrub, storytelling]
summary: Pin sections and scrub timelines with GSAP ScrollTrigger for scroll storytelling, horizontal galleries and product reveals.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# GSAP ScrollTrigger pinning

**Use when:** a section should stay fixed while the user scrolls through a sequence, or content
must scroll horizontally inside a vertical page.

## Quick start
```js
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);

const tl = gsap.timeline({
  scrollTrigger: {
    trigger: ".story", start: "top top", end: "+=2000",
    pin: true, scrub: 1, anticipatePin: 1, invalidateOnRefresh: true,
  },
});
tl.from(".story .phone", { yPercent: 30, scale: 0.85 })
  .to(".story .step-1", { autoAlpha: 0 }, "+=0.2")
  .from(".story .step-2", { autoAlpha: 0, y: 30 }, "<");

// Horizontal gallery
const track = document.querySelector(".h-track");
gsap.to(track, {
  x: () => -(track.scrollWidth - innerWidth), ease: "none",
  scrollTrigger: { trigger: ".h-wrap", pin: true, scrub: 1, end: () => "+=" + track.scrollWidth },
});
```

## Core moves
- `start: "top 80%"` means trigger top meets 80 percent down the viewport. `end: "+=1500"` gives 1500 px of scroll.
- `scrub: true` ties progress exactly to scroll. `scrub: 1` adds 1 s of smoothing, which feels more premium.
- Use `ease: "none"` on scrubbed tweens. Easing on scroll-linked motion feels like lag.
- Function values (`x: () => ...`) plus `invalidateOnRefresh: true` recalculate on resize.
- `toggleActions: "play none none reverse"` for non-scrubbed reveals (onEnter, onLeave, onEnterBack, onLeaveBack).
- Call `ScrollTrigger.refresh()` after images or fonts load, and `ScrollTrigger.matchMedia` or `gsap.matchMedia()` for mobile variants.
- Add `markers: true` while building, remove before shipping.
- RTL horizontal galleries: animate `x` positive (`track.scrollWidth - innerWidth`) because content starts on the right.

## Pitfalls
- Pinning an element inside a transformed parent breaks positioning. Pin the outermost section, or set `pinReparent: true`.
- Creating triggers before layout settles gives wrong start points. Create them after `document.fonts.ready` and images decode.
- Smooth-scroll libraries (Lenis) need `lenis.on('scroll', ScrollTrigger.update)` and `gsap.ticker.add(t => lenis.raf(t * 1000))`.
- Long pins on mobile frustrate users. Keep pinned distance under 2.5 viewport heights and offer a static layout under 768 px.

## Done when
- [ ] Pins release cleanly with no jump at start or end.
- [ ] Resize and orientation change recalculate positions.
- [ ] All triggers are killed on route change (`ScrollTrigger.getAll().forEach(t => t.kill())` or context revert).
- [ ] Reduced motion users get the content unpinned and fully visible.
