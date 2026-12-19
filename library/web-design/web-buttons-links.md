---
id: web-buttons-links
title: Buttons and links
category: web-design
tags: [buttons, links, pill, states, loading, focus]
summary: Define the house pill button set (primary, ghost, light, danger, icon) with sizes, hover lift, focus ring, loading and disabled states.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Buttons and links

**Use when:** setting up the base interactive elements of any house-style site. Every other component reuses these classes.

## Quick start
```html
<a class="btn" href="/shop">Shop now</a>
<button class="btn ghost">Learn more</button>
<button class="btn lg" data-loading>Pay 578 SAR</button>
<button class="icon-btn" aria-label="Search"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" stroke-width="2"/><path d="M20 20l-4-4" stroke="currentColor" stroke-width="2"/></svg></button>
<a class="link" href="/returns">Return policy</a>
```

## Snippet
```css
.btn { --h: 46px; display: inline-flex; align-items: center; justify-content: center; gap: 8px; height: var(--h); padding: 0 22px;
  border-radius: 999px; border: 1px solid var(--cm-ink); background: var(--cm-ink); color: var(--cm-bg);
  font-family: inherit; font-weight: 500; font-size: 14.5px; line-height: 1; letter-spacing: .01em; white-space: nowrap; cursor: pointer; text-decoration: none;
  transition: transform .2s var(--cm-ease), box-shadow .2s var(--cm-ease), background .2s, opacity .2s; }
.btn:hover { transform: translateY(-1px); box-shadow: 0 8px 20px -8px rgba(0,0,0,.45); }
.btn:active { transform: translateY(0); }
.btn:focus-visible { outline: 2px solid var(--cm-accent); outline-offset: 3px; }
.btn.ghost { background: transparent; color: var(--cm-ink); border-color: var(--cm-line); }
.btn.ghost:hover { border-color: var(--cm-ink); box-shadow: none; }
.btn.light { background: #fff; color: #141414; border-color: #fff; }
.btn.accent { background: var(--cm-grad); color: var(--cm-ink); border: 0; }
.btn.danger { background: #b3412f; border-color: #b3412f; color: #fff; }
.btn.sm { --h: 36px; padding: 0 14px; font-size: 13px; } .btn.lg { --h: 54px; padding: 0 30px; font-size: 15.5px; }
.btn.block { width: 100%; }
.btn:disabled, .btn[aria-disabled=true] { opacity: .45; pointer-events: none; }
.btn[data-loading] { color: transparent; position: relative; pointer-events: none; }
.btn[data-loading]::after { content: ""; position: absolute; width: 18px; height: 18px; border-radius: 999px;
  border: 2px solid var(--cm-bg); border-inline-end-color: transparent; animation: spin .7s linear infinite; }
@keyframes spin { to { rotate: 1turn; } }
.icon-btn { display: inline-grid; place-items: center; width: 42px; height: 42px; border-radius: 999px; border: 0; background: transparent; color: inherit; }
.icon-btn:hover { background: var(--cm-surface); } .icon-btn svg { width: 20px; height: 20px; }
.link { text-decoration: underline; text-underline-offset: 3px; text-decoration-color: var(--cm-line); transition: text-decoration-color .2s; }
.link:hover { text-decoration-color: currentColor; }
```
```js
async function withLoading(btn, task) {
  btn.setAttribute('data-loading', ''); btn.setAttribute('aria-busy', 'true');
  try { return await task(); } finally { btn.removeAttribute('data-loading'); btn.removeAttribute('aria-busy'); }
}
```

## Core moves
- `<a>` navigates, `<button>` acts. Never `div onclick`.
- One primary filled button per view; secondary actions use `ghost` or `link`.
- Heights 36 / 46 / 54 px; tap targets at least 44 px on touch (pad small buttons with margin or hit area).
- Icon-only buttons need `aria-label`; SVGs get `aria-hidden="true"`.
- Loading state keeps width (text turns transparent) so the layout does not jump.
- On `night` theme the primary inverts automatically because it uses `--cm-ink` and `--cm-bg`.

## Pitfalls
- Removing focus outlines without a replacement: keyboard users get lost.
- `pointer-events: none` alone does not stop keyboard activation: also set `disabled` or check `aria-disabled` in the handler.
- Long labels wrapping inside pills: keep labels to 1 to 3 words.

## Done when
- [ ] All variants pass 4.5:1 text contrast in every theme.
- [ ] Focus ring visible on every button and link.
- [ ] Loading state prevents double submit and announces busy.
