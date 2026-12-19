---
id: web-modal
title: Modal dialog
category: web-design
tags: [modal, dialog, overlay, focus-trap, backdrop, a11y]
summary: Build modals on the native dialog element with showModal, blurred backdrop, entry animation, light dismiss and focus return.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Modal dialog

**Use when:** a task needs full attention: confirm a destructive action, a short form, a video, a sign in prompt.

## Quick start
```html
<button class="btn" data-open="confirm">Delete store</button>
<dialog id="confirm" class="modal" aria-labelledby="confirm-title">
  <form method="dialog">
    <h2 id="confirm-title">Delete <em>this store</em>?</h2>
    <p class="muted">All products and orders will be archived for 30 days, then removed.</p>
    <div class="actions">
      <button class="btn ghost" value="cancel" autofocus>Cancel</button>
      <button class="btn danger" value="confirm">Delete</button>
    </div>
  </form>
</dialog>
```

## Snippet
```js
document.addEventListener('click', e => {
  const opener = e.target.closest('[data-open]');
  if (opener) { const d = document.getElementById(opener.dataset.open); d.showModal(); d._opener = opener; }
});
document.querySelectorAll('dialog.modal').forEach(d => {
  d.addEventListener('click', e => { if (e.target === d) d.close('cancel'); });     // light dismiss on backdrop
  d.addEventListener('close', () => { d._opener?.focus();
    if (d.returnValue === 'confirm') console.log('confirmed', d.id); });
});
```
```css
.modal { width: min(480px, calc(100% - 32px)); padding: 32px; border: 0; border-radius: 28px; background: var(--cm-bg); color: var(--cm-ink);
  box-shadow: 0 40px 80px -20px rgba(0,0,0,.35); }
.modal::backdrop { background: rgba(15,19,17,.45); backdrop-filter: blur(6px); }
.modal h2 { font-family: "Instrument Serif", serif; font-weight: 400; font-size: 32px; margin-bottom: 8px; }
.actions { display: flex; gap: 10px; justify-content: flex-end; margin-top: 28px; }
.modal[open] { animation: pop .35s var(--cm-ease); } .modal[open]::backdrop { animation: fade .35s ease; }
@keyframes pop { from { opacity: 0; transform: translateY(12px) scale(.97); } }
@keyframes fade { from { opacity: 0; } }
html:has(dialog[open]) { overflow: hidden; }                    /* scroll lock */
@media (prefers-reduced-motion: reduce) { .modal[open], .modal[open]::backdrop { animation: none; } }
```

## Core moves
- `showModal()` gives focus trapping, inert background, Esc to close and top layer stacking for free.
- `form method="dialog"` closes the dialog and sets `returnValue` from the clicked button's `value`.
- Put `autofocus` on the safest action (Cancel) for destructive confirms.
- Return focus to the element that opened the dialog on close.
- Title connected via `aria-labelledby`; keep content short, one task per modal.
- On phones, turn it into a bottom sheet: `margin-block-end: 0; border-radius: 28px 28px 0 0; width: 100%` under 600 px.

## Pitfalls
- Using `show()` instead of `showModal()`: no backdrop, no trap, no Esc.
- Stacking modals on modals: redesign the flow, use a page or drawer.
- Opening modals automatically on page load: annoying and bad for CLS-like UX metrics.

## Done when
- [ ] Esc, backdrop click and Cancel all close it; focus returns to the trigger.
- [ ] Background does not scroll while open.
- [ ] Screen reader announces the dialog title on open.
