---
id: web-error-pages
title: 404 and error pages
category: web-design
tags: [404, 500, error, offline, maintenance, recovery]
summary: Create 404, 500, offline and maintenance pages that keep brand tone, return the right status code and route users back to content.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# 404 and error pages

**Use when:** a site needs not found, server error, offline or maintenance pages. A good error page recovers the visit instead of ending it.

## Quick start
```html
<main class="err-page">
  <p class="code" aria-hidden="true">404</p>
  <h1>This page took a <em>wrong turn</em></h1>
  <p class="muted">The link may be old or mistyped. Try search or start from home.</p>
  <form action="/search" role="search"><input name="q" type="search" placeholder="Search products" aria-label="Search">
    <button class="btn">Search</button></form>
  <nav class="row"><a class="btn ghost" href="/">Home</a><a class="btn ghost" href="/shop">Shop</a><a class="btn ghost" href="/help">Help</a></nav>
</main>
```

## Snippet
```css
.err-page { min-height: 80svh; display: grid; place-content: center; justify-items: center; text-align: center; gap: 18px; padding: 24px; }
.code { font-family: "Instrument Serif", serif; font-size: clamp(120px, 24vw, 240px); line-height: .9; margin: 0;
  background: var(--cm-grad); -webkit-background-clip: text; background-clip: text; color: transparent; }
.err-page h1 { font-family: "Instrument Serif", serif; font-weight: 400; font-size: clamp(32px, 5vw, 52px); }
.err-page form { display: flex; gap: 8px; width: min(460px, 100%); }
.err-page input { flex: 1; height: 46px; border-radius: 999px; border: 1px solid var(--cm-line); padding-inline: 18px; }
@media (prefers-reduced-motion: no-preference) {
  .code { animation: float 6s var(--cm-ease) infinite alternate; }
  @keyframes float { to { transform: translateY(-10px); } } }
```

## Server status codes
```js
// Express
app.use((req, res) => res.status(404).sendFile('404.html', { root: 'public' }));
app.use((err, req, res, next) => { console.error(err); res.status(500).sendFile('500.html', { root: 'public' }); });
```
- Next.js: `app/not-found.tsx` and `app/error.tsx`; Astro: `src/pages/404.astro`; Nginx: `error_page 404 /404.html;`.
- Maintenance: return `503` with `Retry-After: 3600` so search engines do not drop pages.

## Core moves
- Return a real 404 status, never a 200 "soft 404".
- Keep the header and footer so navigation still works.
- Include search plus 3 useful links (home, popular category, help).
- 500 page is static HTML with inline CSS: it must render even when the app is broken.
- Offline page cached by the service worker for PWAs.
- Log 404 paths and add redirects (301) for popular broken URLs.
- Never print stack traces or internal error messages to users.

## Pitfalls
- Redirecting every 404 to home: confusing and bad for SEO.
- Error page that loads the same failing bundle: keep it dependency free.
- Jokes that blame the user: keep the tone kind and helpful.

## Done when
- [ ] `curl -I https://site/xyz` shows `404`, and a forced error shows `500`.
- [ ] Error pages render with JS disabled.
- [ ] Search and home links work from the error page.
- [ ] Arabic version exists for bilingual sites.
