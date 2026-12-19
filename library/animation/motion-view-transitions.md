---
id: motion-view-transitions
title: View Transitions API
category: animation
tags: [view-transitions, page-transition, morph, spa, mpa]
summary: Morph elements between states and pages with the View Transitions API for same-document and cross-document navigation.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# View Transitions API

**Use when:** a product card should morph into a detail page, a list reorders, or the whole page
cross-fades between routes, with the browser doing the snapshot work.

## Quick start (same document)
```js
function go(update) {
  if (!document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) return update();
  document.startViewTransition(() => update());
}
go(() => renderProduct(id));
```
```css
.product-img { view-transition-name: hero-img; }   /* must be unique on the page */
::view-transition-group(hero-img) { animation-duration: 600ms; animation-timing-function: cubic-bezier(.16,1,.3,1); }
::view-transition-old(root) { animation: 260ms ease-in both fade-out; }
::view-transition-new(root) { animation: 420ms cubic-bezier(.2,.7,.2,1) both fade-in; }
@keyframes fade-out { to { opacity: 0; } }
@keyframes fade-in { from { opacity: 0; transform: translateY(12px); } }
```

## Cross-document (MPA, Chrome 126+, Safari 18.2+)
```css
@view-transition { navigation: auto; }   /* add on both pages, same origin only */
```

## Core moves
- Give each morphing pair the same `view-transition-name` on the old and new state. Names must be unique at the moment of capture.
- For lists, set names inline: `style="view-transition-name: card-${id}"`, or use `view-transition-name: match-element` (Chrome 137+).
- Use `view-transition-class: card` to style many groups with one rule: `::view-transition-group(*.card) { ... }`.
- `startViewTransition` returns an object with `ready`, `finished` and `updateCallbackDone` promises for custom JS animation.
- Types (`document.startViewTransition({ update, types: ['forward'] })`) let you style back and forward differently via `:active-view-transition-type(forward)`.
- In Next.js App Router use `unstable_ViewTransition` from React or the `next-view-transitions` package. In Astro add `<ClientRouter />`.

## Pitfalls
- Duplicate `view-transition-name` values abort the transition with a console error. Remove names from hidden duplicates.
- Text morphing between very different sizes looks stretched. Cross-fade text and morph only images and containers.
- The page is non-interactive during the transition. Keep total time under 700 ms.
- Firefox support landed late (144). Always keep the plain `update()` fallback.

## Done when
- [ ] Navigation works identically without the API.
- [ ] No duplicate-name errors in the console.
- [ ] Shared elements (image, title, price) morph, the rest cross-fades.
- [ ] Reduced motion skips the transition.
