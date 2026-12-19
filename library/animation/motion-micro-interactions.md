---
id: motion-micro-interactions
title: Micro-interactions for buttons and likes
category: animation
tags: [micro-interactions, like, button, feedback, add-to-cart]
summary: Design press, like, add-to-cart and toggle feedback with burst particles, haptics and optimistic UI in under 400 ms.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Micro-interactions for buttons and likes

**Use when:** a button, heart, bookmark, add-to-cart or toggle needs satisfying feedback that
confirms the action instantly.

## Quick start: heart like with burst
```html
<button class="like" aria-pressed="false" aria-label="Like">
  <svg viewBox="0 0 24 24"><path d="M12 21s-7.5-4.6-9.5-9.2C1 8 3.4 4.5 7 4.5c2 0 3.5 1.2 5 3 1.5-1.8 3-3 5-3 3.6 0 6 3.5 4.5 7.3C19.5 16.4 12 21 12 21z"/></svg>
</button>
```
```css
.like { position: relative; border: 0; background: none; cursor: pointer; }
.like svg { width: 28px; fill: transparent; stroke: var(--cm-ink); stroke-width: 1.6; transition: transform 150ms; }
.like:active svg { transform: scale(.85); }
.like[aria-pressed="true"] svg { fill: #E8466F; stroke: #E8466F; animation: pop 450ms cubic-bezier(.34,1.56,.64,1); }
@keyframes pop { 0% { transform: scale(.6); } 60% { transform: scale(1.2); } 100% { transform: scale(1); } }
.like i { position: absolute; left: 50%; top: 50%; width: 5px; height: 5px; border-radius: 50%; background: #F3D27A; pointer-events: none;
  animation: burst 550ms cubic-bezier(.2,.7,.2,1) forwards; }
@keyframes burst { from { transform: translate(-50%,-50%) rotate(var(--a)) translateY(0) scale(1); opacity: 1; }
  to { transform: translate(-50%,-50%) rotate(var(--a)) translateY(-26px) scale(0); opacity: 0; } }
```
```js
document.querySelectorAll(".like").forEach(btn => btn.addEventListener("click", () => {
  const on = btn.getAttribute("aria-pressed") !== "true";
  btn.setAttribute("aria-pressed", on);
  if (!on) return;
  for (let k = 0; k < 8; k++) {
    const dot = document.createElement("i"); dot.style.setProperty("--a", `${k * 45}deg`);
    btn.append(dot); dot.addEventListener("animationend", () => dot.remove());
  }
  navigator.vibrate?.(10);
  saveLike().catch(() => btn.setAttribute("aria-pressed", "false"));   // optimistic, roll back on error
}));
```

## Core moves
- Respond within 100 ms. Press scale `.95` to `.98` on `:active` is the cheapest win on every button.
- Whole interaction under 400 to 600 ms. Feedback is a confirmation, not a show.
- Add-to-cart: button text morphs to a checkmark, then a small thumbnail flies to the cart icon (use a FLIP with `getBoundingClientRect`) and the cart badge bumps (`scale 1.3` then 1).
- Loading buttons: keep width fixed, swap label for a spinner, and never let the button collapse.
- Toggles: slide the knob with a spring and cross-fade the track color over 200 ms.
- Use optimistic UI: animate success immediately and roll back with a gentle shake (`translateX` 4 px, 3 times) on error.
- Haptics on mobile web: `navigator.vibrate(10)` where supported. Native: Expo `Haptics.impactAsync(Light)`.

## Pitfalls
- State only shown through animation is invisible to assistive tech. Always update `aria-pressed` or text.
- Burst particles appended without cleanup leak DOM nodes. Remove them on `animationend`.
- Overshoot on every button feels childish. Reserve it for likes and celebratory moments.
- Double clicks trigger twice. Debounce network calls, not the visual feedback.

## Done when
- [ ] Visual feedback within 100 ms of press.
- [ ] Accessible state updated alongside animation.
- [ ] Error path rolls back visibly.
- [ ] No leaked particle nodes after 50 clicks.
