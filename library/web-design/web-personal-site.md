---
id: web-personal-site
title: Personal site
category: web-design
tags: [personal, about, resume, cv, blog, minimal]
summary: Ship a fast minimal personal site with about, now, writing and contact pages, readable typography and zero framework weight.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Personal site

**Use when:** someone wants a home on the web for their name: bio, CV, links, notes. Speed and readability matter more than effects.

## Quick start
```html
<!doctype html>
<html lang="en" data-theme="shop">
<head>
  <meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
  <title>Riyadh Alotaibi</title>
  <meta name="description" content="Developer and designer in Riyadh. Building ClaudeMax and RiyadhShop.">
  <link rel="stylesheet" href="/claudemax.css">
</head>
<body class="page">
  <header><a href="/" class="name">Riyadh Alotaibi</a>
    <nav><a href="/writing">Writing</a> <a href="/now">Now</a> <a href="/cv">CV</a></nav></header>
  <main>
    <h1>Hi, I build <em>calm</em> software.</h1>
    <p>Two short paragraphs about what you do and for whom.</p>
    <ul class="links"><li><a href="https://github.com/">GitHub</a></li><li><a href="mailto:me@example.com">Email</a></li></ul>
  </main>
</body>
</html>
```

## Snippet
```css
.page { max-width: 680px; margin-inline: auto; padding: 48px 24px 96px; font-size: 17px; line-height: 1.7; }
.page header { display: flex; justify-content: space-between; align-items: baseline; margin-bottom: 96px; }
.page h1 { font-family: "Instrument Serif", serif; font-weight: 400; font-size: clamp(40px, 6vw, 64px); line-height: 1.05; }
.page h1 em { color: var(--cm-accent); }
.page a { text-decoration: underline; text-underline-offset: 4px; text-decoration-color: var(--cm-line); }
.page a:hover { text-decoration-color: var(--cm-ink); }
.links { display: flex; gap: 20px; padding: 0; list-style: none; }
```

## Core moves
- Single column, 60 to 72 characters per line (`max-width: 680px` at 17 px).
- Pages: home, writing (list by date), now (what you are doing this month), CV, contact.
- Static output (Astro, Eleventy or plain HTML). Total page weight under 100 KB without images.
- Add `rel="me"` on social links for identity verification.
- Offer a theme switch between `shop` and `soft-dark` (see `web-dark-mode-theming`).
- Add RSS at `/rss.xml` if there is writing.

## Pitfalls
- Using a full SPA framework for five pages: ship HTML.
- Fancy cursor followers and scroll hijacking: they hurt reading.
- Stale "now" page from two years ago: add the date at the top.
- Email in plain text attracts spam: use `mailto:` with a contact alias.

## Done when
- [ ] Home loads under 1 s on 4G, under 100 KB.
- [ ] Readable at 320 px wide with no horizontal scroll.
- [ ] Title, description and OG image set per page.
- [ ] All links work and external ones use `rel="noopener"` where `target="_blank"`.
