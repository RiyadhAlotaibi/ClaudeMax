---
id: motion-staggered-grid
title: Staggered grids
category: animation
tags: [stagger, grid, products, reveal, filter]
summary: Reveal and re-sort product grids with staggered entrances, distance-based stagger and FLIP filtering.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Staggered grids

**Use when:** a product grid, gallery or feature list should cascade into view, or animate
smoothly when filtered and sorted.

## Quick start (CSS only)
```html
<ul class="grid">
  <li style="--i:0">...</li><li style="--i:1">...</li><li style="--i:2">...</li>
</ul>
```
```css
.grid > li {
  animation: in 700ms cubic-bezier(.16,1,.3,1) both;
  animation-delay: calc(min(var(--i), 12) * 55ms);
}
@keyframes in { from { opacity: 0; transform: translateY(24px) scale(.98); } }
```

## GSAP: stagger from the grid center
```js
gsap.from(".grid > li", {
  opacity: 0, y: 30, scale: 0.96, duration: 0.8, ease: "expo.out",
  stagger: { each: 0.05, grid: "auto", from: "center" },
  scrollTrigger: { trigger: ".grid", start: "top 80%" },
});
```

## FLIP filtering (GSAP Flip)
```js
import { Flip } from "gsap/Flip";
gsap.registerPlugin(Flip);
function applyFilter(cat) {
  const items = gsap.utils.toArray(".grid > li");
  const state = Flip.getState(items);
  items.forEach(el => el.hidden = cat !== "all" && el.dataset.cat !== cat);
  Flip.from(state, {
    duration: 0.6, ease: "power3.inOut", absolute: true, scale: true,
    onEnter: els => gsap.fromTo(els, { opacity: 0, scale: 0.9 }, { opacity: 1, scale: 1, duration: 0.5 }),
    onLeave: els => gsap.to(els, { opacity: 0, scale: 0.9, duration: 0.3 }),
  });
}
```

## Core moves
- Cap the stagger: `min(var(--i), 12)` so item 40 does not wait 2 seconds.
- Stagger per row in long grids: reveal each row as it scrolls in, not the whole list at once.
- `grid: "auto"` with `from: "center"` or `"edges"` gives a ripple that feels designed.
- For RTL grids, `from: "start"` still follows DOM order, which is visually right to left. That is correct.
- Motion for React: parent `staggerChildren: 0.05` with `whileInView` on the list.
- Filtering without FLIP: `layout` prop on each `motion.li` inside `<AnimatePresence mode="popLayout">`.

## Pitfalls
- Infinite scroll pages re-stagger old items when new ones load. Animate only newly added nodes.
- Stagger on hundreds of items with ScrollTrigger each creates hundreds of triggers. Use `ScrollTrigger.batch(".grid > li", { onEnter: b => gsap.from(b, {...}) })`.
- FLIP on images without fixed aspect ratio jumps while images load. Set `aspect-ratio`.
- Hidden items with `display: none` cannot be measured. Flip handles it, manual FLIP must measure first.

## Done when
- [ ] Total stagger time under about 700 ms per visible batch.
- [ ] Filter and sort animate positions without layout jumps.
- [ ] New items from pagination animate alone.
- [ ] Reduced motion shows the grid instantly.
