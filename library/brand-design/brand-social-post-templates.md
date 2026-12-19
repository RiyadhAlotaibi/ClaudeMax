---
id: brand-social-post-templates
title: Social media post templates
category: brand-design
tags: [social, instagram, template, html, playwright, batch]
summary: Build reusable on-brand post templates in HTML and render them to PNG in batches from a JSON or CSV file.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Social media post templates

**Use when:** a brand needs a steady flow of posts (offers, quotes, product launches, tips) that all look consistent and can be produced in bulk.

## Quick start
```html
<!-- post.html, 1080 x 1350 -->
<html dir="rtl" lang="ar" data-theme="royal-gold">
<body style="margin:0">
<article style="width:1080px;height:1350px;box-sizing:border-box;padding:96px;
  background:var(--cm-bg,#0B0B0C);color:var(--cm-ink,#F5F3EE);
  font-family:'IBM Plex Sans Arabic',sans-serif;display:flex;flex-direction:column;justify-content:space-between">
  <header style="font-size:28px;opacity:.7">{{brand}}</header>
  <h1 style="font:700 104px/1.25 'IBM Plex Sans Arabic';margin:0">{{title}}</h1>
  <footer style="display:flex;justify-content:space-between;font-size:32px">
    <span style="padding:18px 40px;border-radius:999px;background:#D4AF37;color:#0B0B0C">{{cta}}</span>
    <span>{{handle}}</span></footer>
</article></body></html>
```

```python
# render.py (ask first: pip install playwright && playwright install chromium)
import json
from playwright.sync_api import sync_playwright
tpl = open("post.html", encoding="utf-8").read()
with sync_playwright() as p:
    page = p.chromium.launch().new_page(viewport={"width": 1080, "height": 1350})
    for i, row in enumerate(json.load(open("posts.json", encoding="utf-8"))):
        html = tpl
        for k, v in row.items(): html = html.replace("{{" + k + "}}", v)
        page.set_content(html); page.wait_for_timeout(300)
        page.screenshot(path=f"out/post-{i+1:02}.png")
```

## Core moves
- Make 4 to 6 template types: offer, quote, product, tip, announcement, testimonial. Rotate them in the grid.
- Fixed zones: brand mark top, message middle, CTA and handle bottom. Same margins (96 px) in every template.
- Headline 80 to 110 px, body at least 36 px at 1080 width; phones shrink everything by about 3x.
- Use `document.fonts.ready` or a short wait before screenshot so web fonts load.
- Keep text under about 20 words per post; details go in the caption.
- Export PNG for text-heavy posts, JPG quality 90 for photos.

## Pitfalls
- Arabic rendered with the wrong font because it loaded late. Fix: `await page.evaluate("document.fonts.ready")`.
- Template copy overflowing. Fix: add `-webkit-line-clamp` or fit text by shrinking font size in a loop.
- Every post a different style. Fix: lock fonts, colors and margins in the template, only content changes.

## Done when
- [ ] At least 4 template types exist using house tokens.
- [ ] A JSON or CSV drives batch rendering.
- [ ] Output PNGs are exactly 1080 x 1350 and fonts are correct.
