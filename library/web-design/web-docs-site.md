---
id: web-docs-site
title: Documentation site
category: web-design
tags: [docs, documentation, sidebar, search, toc, code-blocks]
summary: Build a three column docs layout with sidebar nav, content, on-page TOC, copy buttons on code, search and prev/next links.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Documentation site

**Use when:** a product, library or API needs reference and guide pages people scan, search and copy code from.

## Quick start
```html
<div class="docs">
  <nav class="docs-nav" aria-label="Docs">
    <p class="group">Getting started</p>
    <a href="/docs/install" aria-current="page">Install</a><a href="/docs/config">Configure</a>
  </nav>
  <main class="docs-main prose">
    <h1>Install</h1>
    <pre><code>npm i claudemax</code></pre>
    <nav class="pager"><a href="/docs/intro">Introduction</a><a href="/docs/config">Configure</a></nav>
  </main>
  <aside class="docs-toc" aria-label="On this page">generated from h2/h3</aside>
</div>
```

## Snippet
```css
.docs { display: grid; grid-template-columns: 260px minmax(0, 1fr) 220px; gap: 48px; max-width: 1400px; margin-inline: auto; padding-inline: 24px; }
.docs-nav, .docs-toc { position: sticky; top: 88px; max-height: calc(100vh - 100px); overflow: auto; font-size: 14px; }
.docs-nav a { display: block; padding: 6px 12px; border-radius: 10px; color: var(--cm-muted); }
.docs-nav a[aria-current=page] { background: var(--cm-surface); color: var(--cm-ink); font-weight: 600; }
.group { font-size: 12px; text-transform: uppercase; letter-spacing: .1em; margin: 20px 12px 6px; color: var(--cm-muted); }
.docs-main { max-width: 760px; min-width: 0; }
pre { position: relative; }
.copy { position: absolute; top: 8px; inset-inline-end: 8px; height: 30px; padding: 0 12px; border-radius: 999px;
  border: 1px solid var(--cm-line); background: var(--cm-bg); font-size: 12px; }
@media (max-width: 1100px) { .docs { grid-template-columns: 240px 1fr; } .docs-toc { display: none; } }
@media (max-width: 760px) { .docs { grid-template-columns: 1fr; } .docs-nav { position: static; max-height: none; } }
```
```js
document.querySelectorAll('pre').forEach(pre => {
  const b = Object.assign(document.createElement('button'), { className: 'copy', textContent: 'Copy', type: 'button' });
  b.onclick = async () => { await navigator.clipboard.writeText(pre.innerText.replace(/Copy$/, '').trim());
    b.textContent = 'Copied'; setTimeout(() => b.textContent = 'Copy', 1500); };
  pre.append(b);
});
```

## Core moves
- Use Astro Starlight, VitePress or Docusaurus for real projects; apply house tokens on top.
- Search with Pagefind (static, no server) or Algolia DocSearch; bind `/` and `Ctrl+K` to open it.
- Every page ends with prev/next and "Edit this page" linking to the repo.
- Headings get anchor links (`id` + `scroll-margin-top: 96px`).
- Show the install command for npm, pnpm and yarn in tabs (see `web-tabs`).
- Version switcher in the top bar if multiple major versions exist.

## Pitfalls
- Grid child overflow from wide code: `min-width: 0` on the content column.
- Sidebar losing scroll position on navigation: persist `scrollTop` in `sessionStorage`.
- Copy button copying its own label: strip it or copy from `code` only.

## Done when
- [ ] Search finds pages by title and heading in under 200 ms.
- [ ] Current page highlighted in the sidebar; TOC highlights the visible section.
- [ ] Every code block has a working copy button.
- [ ] Layout collapses cleanly at 760 px and 1100 px.
