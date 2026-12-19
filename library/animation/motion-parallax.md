---
id: motion-parallax
title: Parallax
category: animation
tags: [parallax, scroll, depth, layers, hero]
summary: Create layered depth on scroll with CSS scroll timelines, GSAP or Motion while staying smooth and motion-safe.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Parallax

**Use when:** a hero, product shot or story section should gain depth by moving layers at
different speeds as the user scrolls.

## Quick start (pure CSS, scroll-driven)
```css
.px-layer {
  animation: px linear both;
  animation-timeline: view();
  animation-range: cover 0% cover 100%;
}
.px-layer[data-depth="1"] { --d: -8%; }
.px-layer[data-depth="2"] { --d: -18%; }
.px-layer[data-depth="3"] { --d: -30%; }
@keyframes px { from { transform: translateY(calc(var(--d) * -1)); } to { transform: translateY(var(--d)); } }
@media (prefers-reduced-motion: reduce) { .px-layer { animation: none; } }
```

## GSAP version (all browsers)
```js
gsap.utils.toArray("[data-speed]").forEach(el => {
  gsap.to(el, {
    yPercent: () => -100 * (1 - parseFloat(el.dataset.speed)), ease: "none",
    scrollTrigger: { trigger: el.closest("section"), start: "top bottom", end: "bottom top", scrub: true },
  });
});
```

## Motion for React
```jsx
const ref = useRef(null);
const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
const y = useTransform(scrollYProgress, [0, 1], ["-12%", "12%"]);
return <section ref={ref}><motion.img style={{ y }} src="/hero.avif" /></section>;
```

## Core moves
- Keep movement subtle: 5 to 30 percent of element height. Big offsets feel like a broken page.
- Background layers move slower (smaller offsets), foreground layers faster. Text should usually not move at all.
- Oversize the moving image by the travel distance (`height: 120%`, `inset: -10% 0`) so edges never show.
- Mouse parallax on hero: translate layers by `(pointerX - center) * depth * 0.02` with a lerp, desktop only.
- Use `ease: "none"` for scroll-linked tweens and `scrub: true` or `scrub: 0.5`.
- Prefer the CSS version where supported, it runs off the main thread.

## Pitfalls
- `background-attachment: fixed` parallax is ignored on iOS and repaints on desktop. Avoid it.
- Scroll event listeners that set `top` cause jank. Use transforms via timelines.
- Parallax on long text causes motion sickness. Apply it to imagery and decoration only.
- Smooth scroll libraries plus CSS scroll timelines can desync. Pick one system per page.

## Done when
- [ ] No image edges reveal at any scroll position.
- [ ] Text stays static and readable.
- [ ] Reduced motion disables all parallax.
- [ ] Frame rate stays at 60 fps on a mid-range phone.
