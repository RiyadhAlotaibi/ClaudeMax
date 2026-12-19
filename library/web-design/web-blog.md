---
id: web-blog
title: Blog
category: web-design
tags: [blog, articles, typography, rss, reading, markdown]
summary: Design a blog index and article template with editorial serif headings, 68ch measure, reading time, TOC, RSS and Article schema.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Blog

**Use when:** a site needs articles: company blog, personal writing, store journal. Reading comfort is the product.

## Quick start
```html
<article class="post">
  <header>
    <p class="eyebrow"><a href="/blog/design">Design</a> <span aria-hidden="true">/</span> 6 min read</p>
    <h1>Why white space <em>sells</em></h1>
    <p class="dek">A short summary in one or two sentences.</p>
    <p class="byline">By Riyadh Alotaibi, <time datetime="2026-12-18">18 Dec 2026</time></p>
  </header>
  <img class="cover" src="/blog/space.avif" width="1600" height="900" alt="">
  <div class="prose">markdown output here</div>
</article>
```

## Snippet
```css
.post { max-width: 720px; margin-inline: auto; padding: 64px 24px; }
.post h1 { font-family: "Instrument Serif", serif; font-weight: 400; font-size: clamp(40px, 6vw, 68px); line-height: 1.04; }
.dek { font-size: 20px; color: var(--cm-muted); margin-top: 16px; }
.cover { width: 100%; border-radius: 24px; margin-block: 40px; aspect-ratio: 16/9; object-fit: cover; }
.prose { font-size: 18px; line-height: 1.75; }
.prose > * + * { margin-top: 1.2em; }
.prose h2 { font-size: 28px; margin-top: 2em; scroll-margin-top: 96px; }
.prose a { color: var(--cm-accent); text-underline-offset: 3px; }
.prose blockquote { border-inline-start: 3px solid var(--cm-accent); padding-inline-start: 20px; font-family: "Instrument Serif", serif; font-size: 24px; }
.prose pre { background: var(--cm-surface); border-radius: 14px; padding: 18px; overflow-x: auto; font-size: 14px; }
.prose img { border-radius: 16px; }
```
```js
// reading time: 200 words per minute, Arabic ~180
const words = document.querySelector('.prose').innerText.trim().split(/\s+/).length;
document.querySelector('[data-read]')?.replaceChildren(`${Math.max(1, Math.round(words / 200))} min read`);
```

## Core moves
- Measure: 60 to 75 characters per line; 18 px body on desktop, 17 px on mobile.
- Index page: featured post large, then a 3 column grid of cards with date and category.
- Auto table of contents from `h2` for posts over 1,500 words, sticky in the side gutter on desktop.
- `Article` JSON-LD with headline, datePublished, author, image.
- RSS at `/rss.xml` and `<link rel="alternate" type="application/rss+xml">` in the head.
- Related posts (3) and a newsletter box at the end, not in the middle of the text.

## Pitfalls
- Grey 300 weight body text: use 400 weight and `--cm-ink` at 4.5:1 or better.
- Cover images used as LCP without dimensions: always set width and height.
- Code blocks overflowing on mobile: `overflow-x: auto` on `pre`.

## Done when
- [ ] Article passes Lighthouse SEO 100 and Accessibility 95+.
- [ ] RSS validates and lists the latest 20 posts.
- [ ] Headings form a correct outline (one h1, then h2/h3).
- [ ] Arabic posts render with `dir="rtl"` and IBM Plex Sans Arabic.
