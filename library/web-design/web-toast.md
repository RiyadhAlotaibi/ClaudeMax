---
id: web-toast
title: Toast notifications
category: web-design
tags: [toast, notification, snackbar, aria-live, undo, feedback]
summary: Build a tiny toast system with a live region, stacking, auto dismiss with pause on hover, success, error and undo actions.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Toast notifications

**Use when:** confirming a background action (added to cart, saved, copied) or offering undo. Not for errors that block the user, use inline messages for those.

## Quick start
```html
<ol id="toasts" class="toasts" aria-live="polite" aria-relevant="additions"></ol>
<script type="module">
  import { toast } from './toast.js';
  toast('Added to bag', { type: 'success', action: { label: 'View bag', run: () => openCart() } });
</script>
```

## Snippet
```js
// toast.js
const host = document.getElementById('toasts');
export function toast(msg, { type = 'info', timeout = 4000, action } = {}) {
  const li = document.createElement('li');
  li.className = `toast ${type}`;
  li.setAttribute('role', type === 'error' ? 'alert' : 'status');
  const text = Object.assign(document.createElement('span'), { textContent: msg });   // textContent: no XSS
  li.append(text);
  if (action) li.append(Object.assign(document.createElement('button'), { textContent: action.label,
    className: 'toast-act', onclick: () => { action.run(); dismiss(); } }));
  li.append(Object.assign(document.createElement('button'), { className: 'toast-x', ariaLabel: 'Dismiss', textContent: 'x', onclick: () => dismiss() }));
  host.prepend(li);
  let left = timeout, start = Date.now(), timer = setTimeout(dismiss, left);
  li.onmouseenter = li.onfocusin = () => { clearTimeout(timer); left -= Date.now() - start; };
  li.onmouseleave = li.onfocusout = () => { start = Date.now(); timer = setTimeout(dismiss, left); };
  function dismiss() { clearTimeout(timer); li.classList.add('out'); li.addEventListener('animationend', () => li.remove(), { once: true }); }
  [...host.children].slice(4).forEach(n => n.remove());                              // max 4
  return dismiss;
}
```
```css
.toasts { position: fixed; z-index: 100; bottom: 20px; inset-inline-end: 20px; display: grid; gap: 10px; padding: 0; margin: 0; list-style: none; width: min(380px, calc(100% - 40px)); }
.toast { display: flex; align-items: center; gap: 12px; padding: 14px 14px 14px 18px; border-radius: 18px; background: var(--cm-ink); color: var(--cm-bg);
  box-shadow: 0 20px 40px -16px rgba(0,0,0,.4); font-size: 14.5px; animation: t-in .4s var(--cm-ease); }
.toast span { flex: 1; }
.toast.success { border-inline-start: 4px solid #22C9A0; } .toast.error { border-inline-start: 4px solid #e0614b; }
.toast-act { border: 0; background: none; color: var(--cm-accent-2, #C8F58A); font-weight: 600; }
.toast-x { border: 0; background: none; color: inherit; opacity: .6; width: 28px; height: 28px; border-radius: 999px; }
.toast.out { animation: t-out .25s ease forwards; }
@keyframes t-in { from { opacity: 0; transform: translateY(12px) scale(.98); } }
@keyframes t-out { to { opacity: 0; transform: translateY(6px); } }
@media (max-width: 600px) { .toasts { inset-inline: 12px; bottom: 12px; width: auto; } }
```

## Core moves
- One live region exists on page load; toasts are added into it so screen readers announce them.
- `role="status"` for info and success, `role="alert"` for errors.
- 4 s default, 6 to 10 s when there is an action; pause on hover and focus.
- Undo pattern: perform the action optimistically, call the API after the toast expires unless undone.
- Max 4 visible; newest on top.
- Inverted colours (`--cm-ink` background) stand out on both light and dark themes.

## Pitfalls
- Building toast HTML with `innerHTML` and user text: XSS risk. Use `textContent`.
- Critical errors only in a toast that disappears: show inline too.
- Toasts covering the mobile checkout button: offset with `bottom: calc(12px + env(safe-area-inset-bottom))`.

## Done when
- [ ] Screen reader announces each toast once.
- [ ] Timer pauses on hover and keyboard focus.
- [ ] Undo restores state and cancels the server call.
