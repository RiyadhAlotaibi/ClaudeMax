---
id: motion-glassmorphism
title: Glassmorphism with motion
category: animation
tags: [glass, backdrop-filter, blur, frosted, navbar]
summary: Build frosted glass panels with backdrop-filter, edge highlights and motion that stay readable and fast.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Glassmorphism with motion

**Use when:** a navbar, floating cart, modal or card should sit on a colorful background (mesh,
photo, video) and look like frosted glass that reacts to movement.

## Quick start
```css
.glass {
  background: color-mix(in oklab, var(--cm-surface) 55%, transparent);
  backdrop-filter: blur(18px) saturate(160%);
  -webkit-backdrop-filter: blur(18px) saturate(160%);
  border: 1px solid color-mix(in oklab, white 35%, transparent);
  border-radius: var(--cm-radius, 22px);
  box-shadow: 0 1px 0 inset rgba(255,255,255,.35), 0 20px 50px -20px rgba(0,0,0,.35);
  transition: transform 400ms var(--cm-ease), background-color 400ms;
}
/* Navbar that turns to glass after scroll */
.nav { transition: background-color 300ms, backdrop-filter 300ms, padding 300ms var(--cm-ease); }
.nav.scrolled { background: color-mix(in oklab, var(--cm-bg) 60%, transparent); backdrop-filter: blur(14px); padding-block: 10px; }

/* Light reflection that follows the pointer */
.glass { --mx: 50%; --my: 0%; background-image: radial-gradient(400px circle at var(--mx) var(--my), rgba(255,255,255,.18), transparent 60%); }
```
```js
document.querySelectorAll(".glass").forEach(el => el.addEventListener("pointermove", e => {
  const r = el.getBoundingClientRect();
  el.style.setProperty("--mx", `${e.clientX - r.left}px`);
  el.style.setProperty("--my", `${e.clientY - r.top}px`);
}));
new IntersectionObserver(([e]) => document.querySelector(".nav").classList.toggle("scrolled", !e.isIntersecting))
  .observe(document.querySelector("#top-sentinel"));
```

## Core moves
- Glass only works over something colorful. Put a mesh gradient (motion-mesh-gradient) or image behind it.
- Blur 12 to 24 px and saturation 140 to 180 percent. Lower blur reads as dirty plastic, higher looks milky.
- The inset 1 px white top shadow sells the edge highlight more than any border.
- Animate the panel with transform (lift, scale .98 to 1) and opacity. Never animate the blur radius continuously.
- Use an IntersectionObserver sentinel for the scrolled navbar state instead of a scroll listener.
- Fallback: `@supports not (backdrop-filter: blur(1px)) { .glass { background: var(--cm-surface); } }`.

## Pitfalls
- Nested backdrop-filters (glass inside glass) are very expensive and often render wrong. One glass layer per stack.
- Animating `backdrop-filter` values every frame tanks frame rate on mobile. Toggle once with a short transition.
- Text on glass over busy photos fails contrast. Raise surface opacity to 70 percent or more behind body text.
- Firefox needs no prefix now, but Safari still needs `-webkit-backdrop-filter`.

## Done when
- [ ] Panels have a solid fallback without backdrop-filter.
- [ ] Body text on glass passes 4.5:1.
- [ ] No nested glass layers.
- [ ] Scroll state uses IntersectionObserver.
