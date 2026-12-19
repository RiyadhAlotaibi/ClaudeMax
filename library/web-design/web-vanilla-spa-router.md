---
id: web-vanilla-spa-router
title: Vanilla JS SPA with hash router
category: web-design
tags: [vanilla-js, spa, hash-router, no-build, templates, view-transitions]
summary: Build a no-build single page app with a 40 line hash router, safe templating, focus management, view transitions and lazy views.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Vanilla JS SPA with hash router

**Use when:** a small app or prototype should run from static files (GitHub Pages, a USB stick, an embedded panel) with no framework and no build step.

## Quick start
```html
<!doctype html>
<html lang="en" data-theme="shop">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
  <title>ClaudeMax App</title><link rel="stylesheet" href="claudemax.css"></head>
<body>
  <header class="nav"><a class="logo" href="#/">ClaudeMax</a>
    <nav aria-label="Main"><a href="#/">Home</a><a href="#/projects">Projects</a><a href="#/settings">Settings</a></nav></header>
  <main id="view" tabindex="-1"></main>
  <p id="announcer" class="sr-only" aria-live="polite"></p>
  <script type="module" src="app.js"></script>
</body>
</html>
```

## Snippet
```js
// app.js
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const html = (strings, ...vals) => strings.reduce((out, s, i) => out + s + (i < vals.length ? (vals[i]?.__raw ?? esc(vals[i])) : ''), '');
const raw = s => ({ __raw: s });                     // only for trusted markup you wrote

const routes = [
  { path: /^\/$/, title: 'Home', view: () => html`<section class="hero"><h1>Your <em>workspace</em></h1></section>` },
  { path: /^\/projects$/, title: 'Projects', view: async () => {
      const list = await (await fetch('projects.json')).json();
      return html`<h1>Projects</h1><ul class="card-grid" role="list">${raw(list.map(p =>
        html`<li class="card"><div class="card-body"><h3><a class="stretched" href="#/projects/${encodeURIComponent(p.id)}">${p.name}</a></h3></div></li>`).join(''))}</ul>`; } },
  { path: /^\/projects\/([\w-]+)$/, title: 'Project', view: async ([id]) => (await import('./views/project.js')).default(id, html) },
  { path: /^\/settings$/, title: 'Settings', view: () => html`<h1>Settings</h1>` },
];

async function render() {
  const path = location.hash.slice(1) || '/';
  const match = routes.map(r => ({ r, m: path.match(r.path) })).find(x => x.m);
  const view = document.getElementById('view');
  const markup = match ? await match.r.view(match.m.slice(1).map(decodeURIComponent)) : html`<h1>Not found</h1><a class="btn" href="#/">Home</a>`;
  const swap = () => { view.innerHTML = markup; };                 // markup is escaped by html``
  document.startViewTransition ? await document.startViewTransition(swap).finished : swap();
  const title = match ? match.r.title : 'Not found';
  document.title = `${title} | ClaudeMax`;
  document.querySelectorAll('nav a').forEach(a => a.toggleAttribute('aria-current', a.getAttribute('href') === '#' + path));
  view.focus({ preventScroll: true }); scrollTo(0, 0);
  document.getElementById('announcer').textContent = `${title} page loaded`;
}
addEventListener('hashchange', render);
render();
```
```css
::view-transition-old(root), ::view-transition-new(root) { animation-duration: .3s; animation-timing-function: var(--cm-ease); }
#view:focus { outline: none; }
```

## Core moves
- Hash routing (`#/path`) works on any static host with no server rewrites.
- Every interpolated value goes through `esc` via the `html` tag; `raw()` only wraps markup you generated with `html` yourself.
- After each route change: update `document.title`, move focus to `main`, announce the page, mark `aria-current`.
- Lazy load heavy views with dynamic `import()`.
- Keep state in the URL (`#/projects?tab=open`) or `localStorage`; no global mutable soup.
- Switch to the History API (`pushState` + server fallback) only when clean URLs or SEO matter.

## Pitfalls
- Building HTML with plain template strings and `innerHTML`: XSS from any API field. Use the escaping tag.
- Forgetting focus management: screen reader users do not know the page changed.
- Route regex without anchors (`^...$`): `/projects/1` matches `/projects` first.

## Done when
- [ ] Back, forward, reload and deep links all render the right view.
- [ ] A project named `<img src=x onerror=alert(1)>` renders as text.
- [ ] Title, focus and `aria-current` update on every navigation.
