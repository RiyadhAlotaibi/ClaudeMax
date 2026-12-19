---
id: motion-magnetic-buttons
title: Magnetic buttons
category: animation
tags: [magnetic, button, hover, pointer, cta]
summary: Make CTAs gently pull toward the cursor with a spring, inner content parallax and a clean snap back.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Magnetic buttons

**Use when:** a primary CTA, social icon or nav pill on a desktop landing page should feel alive
by drifting toward the pointer.

## Quick start
```html
<a class="cm-btn magnetic" href="/shop"><span class="magnetic-inner">تسوق الآن</span></a>
```
```js
import { gsap } from "gsap";

if (matchMedia("(hover: hover) and (pointer: fine)").matches &&
    !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  document.querySelectorAll(".magnetic").forEach(btn => {
    const inner = btn.querySelector(".magnetic-inner");
    const xTo = gsap.quickTo(btn, "x", { duration: 0.6, ease: "elastic.out(1, 0.4)" });
    const yTo = gsap.quickTo(btn, "y", { duration: 0.6, ease: "elastic.out(1, 0.4)" });
    const ixTo = gsap.quickTo(inner, "x", { duration: 0.6, ease: "power3.out" });
    const iyTo = gsap.quickTo(inner, "y", { duration: 0.6, ease: "power3.out" });
    const strength = 0.35;

    btn.addEventListener("pointermove", e => {
      const r = btn.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2);
      const dy = e.clientY - (r.top + r.height / 2);
      xTo(dx * strength); yTo(dy * strength);
      ixTo(dx * strength * 0.5); iyTo(dy * strength * 0.5);
    });
    btn.addEventListener("pointerleave", () => { xTo(0); yTo(0); ixTo(0); iyTo(0); });
  });
}
```

## Core moves
- `gsap.quickTo` reuses one tween per axis, so pointermove at 120 Hz stays cheap.
- Strength 0.25 to 0.4 for buttons, up to 0.6 for small round icons. More than that feels slippery.
- Move the inner label at half the strength for a layered, physical feel.
- Elastic ease on release gives the luxury wobble. Keep it short: `elastic.out(1, 0.4)` over 0.6 s.
- Enlarge the hit area with a transparent `::before` (inset -16px) so the pull starts before the edge.
- Without GSAP: use Motion's `animate(btn, { x, y }, { type: "spring", stiffness: 200, damping: 15 })`.

## Pitfalls
- Running on touch devices causes buttons to jump on tap. Gate on `(hover: hover) and (pointer: fine)`.
- Magnetic movement shifts the click target. Keep strength low so clicks still land on the moving button.
- Too many magnetic elements make the page feel unstable. Limit to 1 to 3 key CTAs.
- `getBoundingClientRect` already includes the current translate. That is fine for this formula but do not add the offset twice.

## Done when
- [ ] Effect only runs on fine pointers with motion allowed.
- [ ] Button snaps back exactly to 0 on leave.
- [ ] Keyboard focus styles work without the effect.
- [ ] Clicks register reliably during movement.
