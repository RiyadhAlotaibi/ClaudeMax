---
id: web-tabs
title: Tabs
category: web-design
tags: [tabs, tablist, aria, keyboard, segmented-control, component]
summary: Build accessible tabs with roving tabindex, arrow key navigation, an animated pill indicator and URL hash sync, in about 30 lines of JS.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Tabs

**Use when:** switching between related views in the same place: install commands per package manager, product details, agenda days.

## Quick start
```html
<div class="tabs" data-tabs>
  <div role="tablist" aria-label="Install with" class="tablist">
    <button role="tab" id="t-npm" aria-controls="p-npm" aria-selected="true">npm</button>
    <button role="tab" id="t-pnpm" aria-controls="p-pnpm" aria-selected="false" tabindex="-1">pnpm</button>
    <button role="tab" id="t-yarn" aria-controls="p-yarn" aria-selected="false" tabindex="-1">yarn</button>
    <span class="ind" aria-hidden="true"></span>
  </div>
  <div role="tabpanel" id="p-npm" aria-labelledby="t-npm" tabindex="0"><pre>npm i claudemax</pre></div>
  <div role="tabpanel" id="p-pnpm" aria-labelledby="t-pnpm" tabindex="0" hidden><pre>pnpm add claudemax</pre></div>
  <div role="tabpanel" id="p-yarn" aria-labelledby="t-yarn" tabindex="0" hidden><pre>yarn add claudemax</pre></div>
</div>
```

## Snippet
```js
document.querySelectorAll('[data-tabs]').forEach(root => {
  const tabs = [...root.querySelectorAll('[role=tab]')], ind = root.querySelector('.ind');
  const select = (tab, focus = true) => {
    tabs.forEach(t => { const on = t === tab; t.setAttribute('aria-selected', on); t.tabIndex = on ? 0 : -1;
      document.getElementById(t.getAttribute('aria-controls')).hidden = !on; });
    ind.style.width = tab.offsetWidth + 'px'; ind.style.transform = `translateX(${tab.offsetLeft}px)`;
    if (focus) tab.focus();
    history.replaceState(null, '', '#' + tab.id);
  };
  root.addEventListener('click', e => { const t = e.target.closest('[role=tab]'); if (t) select(t); });
  root.addEventListener('keydown', e => {
    const i = tabs.indexOf(document.activeElement); if (i < 0) return;
    const rtl = getComputedStyle(root).direction === 'rtl';
    const step = { ArrowRight: rtl ? -1 : 1, ArrowLeft: rtl ? 1 : -1 }[e.key];
    if (step) select(tabs[(i + step + tabs.length) % tabs.length]);
    if (e.key === 'Home') select(tabs[0]); if (e.key === 'End') select(tabs.at(-1));
  });
  select(tabs.find(t => '#' + t.id === location.hash) || tabs[0], false);
});
```
```css
.tablist { position: relative; display: inline-flex; padding: 4px; border-radius: 999px; background: var(--cm-surface); border: 1px solid var(--cm-line); }
.tablist [role=tab] { position: relative; z-index: 1; height: 38px; padding: 0 18px; border: 0; background: none; border-radius: 999px; color: var(--cm-muted); }
.tablist [aria-selected=true] { color: var(--cm-bg); }
.ind { position: absolute; top: 4px; left: 0; height: 38px; border-radius: 999px; background: var(--cm-ink); transition: transform .35s var(--cm-ease), width .35s var(--cm-ease); }
[role=tabpanel] { margin-top: 16px; } [role=tabpanel]:focus-visible { outline: 2px solid var(--cm-accent); border-radius: 14px; }
```

## Core moves
- Roving tabindex: only the selected tab is in the tab order; arrows move between tabs.
- Arrow direction flips in RTL (handled above by reading `direction`).
- Indicator uses `offsetLeft` (physical), so `left: 0` stays physical even in RTL.
- Sync the selected tab to the hash so links can open a specific tab.
- Use tabs for 2 to 6 peers; more than that wants a select or a sidebar.

## Pitfalls
- Tabs as page navigation: if each tab is a different URL, use links with `aria-current`.
- Hidden panel content that search engines must index: keep it in the DOM (it is), not fetched on click.
- Activating tabs only on Enter: arrow keys should select immediately for short panels (automatic activation).

## Done when
- [ ] Arrow, Home, End keys work; Tab moves into the panel.
- [ ] Indicator follows the selected tab and resizes on font load (`document.fonts.ready`).
- [ ] Deep link `#t-pnpm` opens the right tab.
