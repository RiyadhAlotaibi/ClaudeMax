---
id: web-drawer
title: Drawer and side sheet
category: web-design
tags: [drawer, side-sheet, cart-drawer, off-canvas, dialog, rtl]
summary: Build a slide-in drawer (cart, filters, mobile nav) on the dialog element that slides from the inline end and flips correctly in RTL.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Drawer and side sheet

**Use when:** showing secondary content without leaving the page: cart after add-to-cart, filters on mobile, nav on small screens, record details in admin.

## Quick start
```html
<button class="icon-btn" data-drawer="cart" aria-label="Open cart">bag svg</button>
<dialog id="cart" class="drawer" aria-labelledby="cart-title">
  <header><h2 id="cart-title">Your bag <span class="muted">(2)</span></h2>
    <button class="icon-btn" data-close aria-label="Close cart">x svg</button></header>
  <div class="drawer-body">line items</div>
  <footer><p class="row"><span>Subtotal</span><span class="spacer"></span><b>578 SAR</b></p>
    <a class="btn block lg" href="/checkout">Checkout</a></footer>
</dialog>
```

## Snippet
```css
.drawer { margin: 0; margin-inline-start: auto; height: 100dvh; max-height: none; width: min(420px, 100%);
  padding: 0; border: 0; background: var(--cm-bg); color: var(--cm-ink); display: flex; flex-direction: column;
  box-shadow: -30px 0 60px -30px rgba(0,0,0,.3); }
.drawer:not([open]) { display: none; }
.drawer::backdrop { background: rgba(15,19,17,.4); backdrop-filter: blur(4px); }
.drawer header, .drawer footer { padding: 20px 24px; display: flex; align-items: center; gap: 12px; }
.drawer header { justify-content: space-between; border-bottom: 1px solid var(--cm-line); }
.drawer footer { flex-direction: column; align-items: stretch; border-top: 1px solid var(--cm-line); }
.drawer-body { flex: 1; overflow: auto; padding: 16px 24px; overscroll-behavior: contain; }
.drawer[open] { animation: slide-in .45s var(--cm-ease); }
@keyframes slide-in { from { transform: translateX(100%); } }
[dir=rtl] .drawer[open] { animation-name: slide-in-rtl; }
@keyframes slide-in-rtl { from { transform: translateX(-100%); } }
.drawer.closing { animation: slide-out .3s var(--cm-ease) forwards; }
@keyframes slide-out { to { transform: translateX(100%); } }
[dir=rtl] .drawer.closing { animation-name: slide-out-rtl; } @keyframes slide-out-rtl { to { transform: translateX(-100%); } }
html:has(.drawer[open]) { overflow: hidden; }
@media (prefers-reduced-motion: reduce) { .drawer[open], .drawer.closing { animation-duration: .01s; } }
```
```js
document.addEventListener('click', e => {
  const o = e.target.closest('[data-drawer]'); if (o) { const d = document.getElementById(o.dataset.drawer); d._opener = o; d.showModal(); }
  const d = e.target.closest('dialog.drawer');
  if (d && (e.target === d || e.target.closest('[data-close]'))) closeDrawer(d);
});
function closeDrawer(d) {
  d.classList.add('closing');
  d.addEventListener('animationend', () => { d.classList.remove('closing'); d.close(); d._opener?.focus(); }, { once: true });
}
document.querySelectorAll('dialog.drawer').forEach(d => d.addEventListener('cancel', e => { e.preventDefault(); closeDrawer(d); }));
```

## Core moves
- `margin-inline-start: auto` pins the drawer to the inline end: right in LTR, left in RTL.
- Width 360 to 440 px on desktop, 100% on phones.
- Header with title and close, scrollable body, sticky footer with the primary action.
- Intercept `cancel` (Esc) to play the closing animation before `close()`.
- Open the cart drawer automatically after add-to-cart, with focus on the heading.
- `overscroll-behavior: contain` stops the page from scrolling when the drawer list ends.

## Pitfalls
- Using `transform` on `inset-inline` without RTL keyframes: drawer slides from the wrong side.
- `100vh` on iOS hides the footer behind the toolbar: use `100dvh`.
- Forgetting focus return: keyboard users lose their place.

## Done when
- [ ] Opens from the correct side in LTR and RTL.
- [ ] Esc, backdrop click and close button all animate out and restore focus.
- [ ] Footer action always visible on a 667 px tall phone.
