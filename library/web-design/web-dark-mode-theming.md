---
id: web-dark-mode-theming
title: Theming and dark mode
category: web-design
tags: [dark-mode, theming, data-theme, prefers-color-scheme, localstorage, switcher]
summary: Switch between ClaudeMax themes with data-theme, follow system dark mode, persist choice without flash, and theme native controls.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Theming and dark mode

**Use when:** a site needs light/dark mode or a theme picker (shop, night, rose, emerald...) that remembers the user's choice.

## Quick start
```html
<head>
  <script>
    // inline, before CSS: prevents the flash of the wrong theme
    (function () {
      var t = localStorage.getItem('cm-theme');
      if (!t || t === 'system') t = matchMedia('(prefers-color-scheme: dark)').matches ? 'night' : 'shop';
      document.documentElement.dataset.theme = t;
    })();
  </script>
  <meta name="color-scheme" content="light dark">
  <link rel="stylesheet" href="claudemax.css">
</head>
<label>Theme
  <select id="themePick">
    <option value="system">System</option><option value="shop">Shop</option><option value="night">Night</option>
    <option value="rose">Rose</option><option value="emerald">Emerald</option><option value="royal-gold">Royal gold</option>
    <option value="noir">Noir</option>
  </select></label>
```

## Snippet
```js
const pick = document.getElementById('themePick'), mq = matchMedia('(prefers-color-scheme: dark)');
const resolve = v => v === 'system' ? (mq.matches ? 'night' : 'shop') : v;
const apply = v => {
  const root = document.documentElement, next = resolve(v);
  const go = () => { root.dataset.theme = next; document.querySelector('meta[name=theme-color]')?.setAttribute('content',
    getComputedStyle(root).getPropertyValue('--cm-bg').trim()); };
  document.startViewTransition && !matchMedia('(prefers-reduced-motion: reduce)').matches ? document.startViewTransition(go) : go();
};
pick.value = localStorage.getItem('cm-theme') || 'system';
pick.onchange = () => { localStorage.setItem('cm-theme', pick.value); apply(pick.value); };
mq.addEventListener('change', () => pick.value === 'system' && apply('system'));
```
```css
[data-theme="night"], [data-theme="soft-dark"], [data-theme="noir"], [data-theme="grape"], [data-theme="royal-gold"] { color-scheme: dark; }
[data-theme="shop"], [data-theme="rose"], [data-theme="emerald"], [data-theme="mint"], [data-theme="gold"] { color-scheme: light; }
::view-transition-old(root), ::view-transition-new(root) { animation-duration: .4s; animation-timing-function: var(--cm-ease); }
img.invert-on-dark { transition: filter .3s; }
[data-theme="night"] img.invert-on-dark { filter: invert(1) hue-rotate(180deg); }   /* for black line diagrams only */
```

## Core moves
- `data-theme` on `<html>` is the single switch; themes only override `--cm-*` tokens.
- Inline the boot script in `<head>` so the theme is set before first paint (no white flash on dark).
- Three-state choice: System, Light theme, Dark theme. "System" follows `prefers-color-scheme` live.
- `color-scheme` makes native scrollbars, form controls and date pickers match.
- Update `<meta name="theme-color">` so mobile browser chrome matches.
- Dark themes: lower shadow reliance, use borders (`--cm-line`) and lighter surfaces for elevation.
- Server-rendered apps can store the theme in a cookie and print `data-theme` on the server.

## Pitfalls
- Pure black `#000` with pure white text: harsh. Night uses #0F1311 and #EEF5EF.
- Brand images with white backgrounds on dark themes: use transparent PNG/SVG or a surface card.
- Toggling a class after `DOMContentLoaded`: causes the flash. Run the script inline in `<head>`.

## Done when
- [ ] Reload on a dark theme shows no light flash.
- [ ] System option follows OS changes without reload.
- [ ] Form controls and scrollbars match the theme.
- [ ] All text passes contrast in every offered theme.
