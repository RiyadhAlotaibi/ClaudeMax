---
id: motion-css-transitions
title: CSS transitions
category: animation
tags: [css, transition, hover, state, ease]
summary: Animate hover, focus and state changes with CSS transitions that feel calm, interruptible and premium.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# CSS transitions

**Use when:** an element moves between two states (hover, focus, open, selected) and you need
smooth, interruptible motion without JavaScript.

## Quick start
```css
.cm-btn {
  transition:
    transform 320ms var(--cm-ease, cubic-bezier(.2,.7,.2,1)),
    box-shadow 320ms var(--cm-ease, cubic-bezier(.2,.7,.2,1)),
    background-color 200ms linear;
}
.cm-btn:hover { transform: translateY(-2px); box-shadow: var(--cm-shadow); }
.cm-btn:active { transform: translateY(0) scale(.98); transition-duration: 90ms; }

/* Enter from display:none (Chrome 117+, Safari 17.4+) */
.cm-pop {
  opacity: 0; transform: translateY(8px) scale(.98);
  transition: opacity 260ms, transform 260ms var(--cm-ease), display 260ms allow-discrete;
}
.cm-pop.open { opacity: 1; transform: none; }
@starting-style { .cm-pop.open { opacity: 0; transform: translateY(8px) scale(.98); } }
```

## Core moves
- List properties explicitly. Never write `transition: all`, it animates layout and colors you did not plan.
- Durations: 120 to 180 ms for press feedback, 240 to 360 ms for hover and toggles, 400 to 600 ms for panels.
- Make the exit faster than the enter (about 70 percent of the enter time) so UI never feels sticky.
- Animate `transform` and `opacity` first. `box-shadow` is acceptable on small elements only.
- Use `@starting-style` plus `transition-behavior: allow-discrete` to animate elements appearing from `display: none`.
- For a different duration on leave, put the leave timing on the base rule and the enter timing on `:hover`.
- Animate a CSS variable smoothly by registering it with `@property` (syntax `<color>`, `<length>`, `<number>`).

## Pitfalls
- Transitioning `height: auto` does nothing. Use `interpolate-size: allow-keywords` (Chrome 129+) or a grid `0fr` to `1fr` trick.
- Hover effects on touch devices stick after tap. Wrap them in `@media (hover: hover) and (pointer: fine)`.
- Transitions on page load flash when classes are added by JS. Add a `.preload *{transition:none}` class and remove it after the first frame.
- Long `transition-delay` on hover makes the UI feel broken. Keep delays under 80 ms for direct input.

## Snippet: accordion without height hacks
```css
.cm-acc { display: grid; grid-template-rows: 0fr; transition: grid-template-rows 360ms var(--cm-ease); }
.cm-acc.open { grid-template-rows: 1fr; }
.cm-acc > div { overflow: hidden; }
```

## Done when
- [ ] No `transition: all` remains in the stylesheet.
- [ ] Hover and press states feel instant (under 200 ms response) and interrupt cleanly mid-way.
- [ ] Hover styles are gated by `(hover: hover)`.
- [ ] Everything still works with `prefers-reduced-motion: reduce` (see motion-reduced-motion).
