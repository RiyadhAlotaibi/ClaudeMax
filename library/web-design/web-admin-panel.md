---
id: web-admin-panel
title: Admin panel
category: web-design
tags: [admin, crud, back-office, roles, bulk-actions, forms]
summary: Design admin CRUD screens: list with filters and bulk actions, detail and edit forms, confirm dialogs, roles and audit trail.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Admin panel

**Use when:** staff manage records (products, orders, users, content). Clarity, speed and safe destructive actions beat decoration.

## Quick start
```html
<header class="page-head">
  <h1>Products <span class="count">128</span></h1>
  <a class="btn" href="/admin/products/new">New product</a>
</header>
<div class="toolbar">
  <input type="search" placeholder="Search by name or SKU" aria-label="Search products">
  <select aria-label="Status"><option value="">All</option><option>Active</option><option>Draft</option></select>
  <div class="bulk" hidden><span id="selCount">0</span> selected
    <button class="btn sm ghost" data-bulk="archive">Archive</button></div>
</div>
<table class="dt">see web-data-table</table>
```

## Snippet
```js
const boxes = () => [...document.querySelectorAll('tbody input[type=checkbox]')];
document.addEventListener('change', e => {
  if (e.target.matches('#selectAll')) boxes().forEach(b => b.checked = e.target.checked);
  const n = boxes().filter(b => b.checked).length;
  document.querySelector('.bulk').hidden = n === 0;
  document.getElementById('selCount').textContent = n;
});
```
```css
.page-head { display: flex; align-items: center; justify-content: space-between; margin-block: 24px; }
.count { font-size: 14px; color: var(--cm-muted); background: var(--cm-surface); padding: 2px 10px; border-radius: 999px; vertical-align: middle; }
.toolbar { display: flex; gap: 12px; flex-wrap: wrap; align-items: center; margin-bottom: 16px; }
.toolbar input, .toolbar select { height: 42px; border: 1px solid var(--cm-line); border-radius: 999px; padding-inline: 16px; background: var(--cm-bg); }
.bulk { display: flex; gap: 8px; align-items: center; padding: 4px 4px 4px 14px; border-radius: 999px; background: var(--cm-ink); color: var(--cm-bg); }
.status { font-size: 12px; padding: 3px 10px; border-radius: 999px; }
.status.active { background: #e8f3ec; color: #2f7a52; } .status.draft { background: var(--cm-surface); color: var(--cm-muted); }
```

## Core moves
- Pattern per resource: list, create, edit, view. Same layout for every resource.
- Filters and search live in the URL query so views are shareable and survive reloads.
- Destructive actions use a confirm dialog that names the object ("Delete 3 products?") and prefer archive over delete.
- Edit forms: sticky save bar at the bottom with "Unsaved changes" state and `beforeunload` guard.
- Role checks happen on the server; the UI only hides what the role cannot do.
- Write an audit log row (who, what, when, before/after) for every change.
- Keyboard shortcuts: `/` focuses search, `n` new record, `Esc` closes dialogs.

## Pitfalls
- Hiding buttons as the only permission check: always enforce on the API.
- Bulk delete without undo: soft delete with a 10 s undo toast.
- Tables that lose selection after pagination: store selected ids in a `Set`.

## Done when
- [ ] Every list has search, filters, sort and pagination reflected in the URL.
- [ ] Destructive actions require confirmation and are logged.
- [ ] Forms keep input after validation errors.
- [ ] Unauthorized API calls return 403 even if the UI is bypassed.
