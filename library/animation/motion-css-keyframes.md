---
id: motion-css-keyframes
title: CSS keyframes
category: animation
tags: [css, keyframes, loop, entrance, animation-fill-mode]
summary: Build entrance, loop and attention animations with @keyframes, fill modes, delays and composition.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# CSS keyframes

**Use when:** motion must run on its own (entrances, loops, pulses, floating badges) rather than
react to a state change.

## Quick start
```css
@keyframes cm-rise {
  from { opacity: 0; transform: translateY(24px); filter: blur(6px); }
  to   { opacity: 1; transform: none; filter: blur(0); }
}
@keyframes cm-float {
  0%, 100% { transform: translateY(0); }
  50%      { transform: translateY(-10px); }
}
.hero-title { animation: cm-rise 900ms var(--cm-ease) both; }
.hero-sub   { animation: cm-rise 900ms var(--cm-ease) 120ms both; }
.badge      { animation: cm-float 5s ease-in-out infinite; }
```

## Core moves
- Use `both` (fill-mode) on entrances so the element holds the `from` state during the delay and the `to` state after.
- Stagger with a custom property: `animation-delay: calc(var(--i) * 70ms)` and set `style="--i:3"` per item.
- Loops that breathe (float, glow) need 4 to 8 s durations and `ease-in-out`. Fast loops read as alerts.
- Combine animations with commas: `animation: cm-rise .9s both, cm-float 6s 1s infinite;`.
- Use `animation-composition: add` (Chrome 112+, Safari 16) to stack a float on top of an existing transform.
- Pause offscreen loops with `animation-play-state: paused` toggled by an IntersectionObserver.
- Use `steps(n)` for sprite sheets and typewriter cursors: `animation: blink 1s steps(2) infinite`.

## Pitfalls
- Two animations that both set `transform` override each other. Split onto a wrapper element or use `animation-composition`.
- `filter: blur()` on large elements is expensive. Keep it to text and small cards, and only on the entrance.
- Restarting an animation by toggling a class needs a reflow: `el.classList.remove('a'); void el.offsetWidth; el.classList.add('a');`.
- Infinite loops on many elements drain mobile battery. Cap at a few decorative loops per viewport.

## Snippet: listen for the end
```js
el.addEventListener('animationend', e => {
  if (e.animationName === 'cm-rise') el.classList.add('ready');
}, { once: true });
```

## Done when
- [ ] Entrances use `both` and no element flashes before its delay.
- [ ] Staggers use `--i` instead of hand-written delays per element.
- [ ] Decorative loops pause when offscreen.
- [ ] Reduced motion disables the loops and shortens entrances to an opacity fade.
