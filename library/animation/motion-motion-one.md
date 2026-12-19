---
id: motion-motion-one
title: Motion One (vanilla Motion)
category: animation
tags: [motion, vanilla-js, waapi, inview, scroll]
summary: Animate any site without a framework using Motion's animate, inView, scroll and stagger, built on Web Animations.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Motion One (vanilla Motion)

**Use when:** a static site, Salla or Shopify theme, or plain HTML page needs smooth animation
with a tiny footprint and no React.

## Quick start
```html
<script type="module">
  import { animate, inView, scroll, stagger, hover, press } from "https://cdn.jsdelivr.net/npm/motion@12/+esm";

  inView(".reveal", (el) => {
    animate(el, { opacity: [0, 1], y: [30, 0] }, { duration: 0.8, ease: [0.16, 1, 0.3, 1] });
  }, { amount: 0.25 });

  animate(".grid > *", { opacity: [0, 1], scale: [0.96, 1] }, { delay: stagger(0.05, { startDelay: 0.2 }) });

  scroll(animate(".progress", { scaleX: [0, 1] }));   // scroll-linked, hardware accelerated

  hover(".cta", (el) => { animate(el, { scale: 1.04 }); return () => animate(el, { scale: 1 }); });
  press(".cta", (el) => { animate(el, { scale: 0.97 }); return () => animate(el, { scale: 1 }); });
</script>
```

## Core moves
- `animate()` uses the Web Animations API under the hood for transform and opacity, so it runs off the main thread.
- Keyframe arrays (`[0, 1]`) set from and to. A single value animates from the current style.
- `stagger(0.05, { from: "center" })` for grids, `from: "last"` for RTL-feeling sequences.
- `inView` returns a stop function, and the callback can return a cleanup that runs on leave.
- `scroll(animation, { target: el, offset: ["start end", "end start"] })` scopes progress to one element.
- Sequences: `animate([[".a", { opacity: 1 }], [".b", { x: 0 }, { at: "-0.2" }]])`.
- Pin a version in the CDN URL (`motion@12`) so the store theme does not break on a major release.

## Pitfalls
- Elements start visible before the module loads. Hide them with a `.js .reveal { opacity: 0 }` rule set by an inline script in `<head>`.
- CDN imports in production should be self-hosted or pinned with integrity to avoid supply-chain surprises.
- `inView` with `amount: 1` never fires for elements taller than the viewport. Use 0.2 to 0.4.
- Do not combine with CSS `transition` on the same property.

## Done when
- [ ] Content is visible if JavaScript fails (no permanent `opacity: 0` without the `.js` class).
- [ ] Version pinned or self-hosted.
- [ ] Scroll animations use `scroll()` rather than scroll event listeners.
- [ ] Reduced motion check wraps decorative animations.
