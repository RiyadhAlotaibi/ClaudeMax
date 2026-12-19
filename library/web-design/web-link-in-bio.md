---
id: web-link-in-bio
title: Link in bio page
category: web-design
tags: [link-in-bio, linktree, social, creator, mobile, profile]
summary: Build a single-file link-in-bio page with avatar, pill link buttons, theme presets and click tracking, under 30 KB.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Link in bio page

**Use when:** a creator, store or brand needs one mobile page for Instagram, TikTok or X bios that lists their important links.

## Quick start
```html
<!doctype html>
<html lang="ar" dir="rtl" data-theme="rose">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Riyadh | روابط</title><link rel="stylesheet" href="claudemax.css"></head>
<body class="bio">
  <img class="avatar" src="avatar.webp" width="96" height="96" alt="Riyadh">
  <h1>رياض</h1><p class="muted">Developer, designer, builder</p>
  <ul class="links" role="list">
    <li><a href="https://riyadhshop.example" data-id="shop">متجر RiyadhShop</a></li>
    <li><a href="https://github.com/RiyadhAlotaibi" data-id="github">GitHub</a></li>
    <li><a class="featured" href="https://youtube.com/" data-id="yt">New video this week</a></li>
  </ul>
</body></html>
```

## Snippet
```css
.bio { min-height: 100svh; max-width: 480px; margin-inline: auto; padding: 56px 20px; text-align: center;
  background: radial-gradient(120% 60% at 50% 0%, color-mix(in srgb, var(--cm-accent) 22%, var(--cm-bg)), var(--cm-bg)); }
.avatar { border-radius: 999px; margin-inline: auto; box-shadow: 0 0 0 4px var(--cm-bg), 0 0 0 6px var(--cm-accent); }
.bio h1 { font-family: "Instrument Serif", "IBM Plex Sans Arabic", serif; font-weight: 400; font-size: 34px; margin-top: 16px; }
.links { display: grid; gap: 12px; padding: 0; margin-top: 32px; }
.links a { display: flex; align-items: center; justify-content: center; min-height: 56px; padding: 0 20px;
  border-radius: 999px; background: var(--cm-surface); border: 1px solid var(--cm-line); font-weight: 500;
  transition: transform .25s var(--cm-ease), box-shadow .25s var(--cm-ease); }
.links a:hover { transform: translateY(-2px) scale(1.01); box-shadow: var(--cm-shadow); }
.links a.featured { background: var(--cm-grad); border: 0; color: var(--cm-ink); }
```
```js
document.querySelectorAll('.links a').forEach(a => a.addEventListener('click', () =>
  navigator.sendBeacon('/api/click', JSON.stringify({ id: a.dataset.id, t: Date.now() }))));
```

## Core moves
- One HTML file, inline critical CSS, total under 30 KB plus avatar (WebP, 96 px at 2x = 192 px source).
- 3 to 7 links. Put this week's priority link first with the `featured` style.
- Theme presets by swapping `data-theme` (`rose`, `gold`, `emerald`, `noir`).
- Track clicks with `sendBeacon` so navigation is not delayed; no third party trackers.
- Host free on GitHub Pages or Cloudflare Pages with a short custom domain.

## Pitfalls
- Opening every link in a new tab inside in-app browsers: keep same tab.
- Long labels wrapping to 3 lines: keep labels under 32 characters.
- Missing OG tags: the bio link preview looks broken when shared.

## Done when
- [ ] Loads instantly inside Instagram and TikTok in-app browsers.
- [ ] Buttons are at least 48 px tall and readable in RTL.
- [ ] Click counts arrive at the endpoint.
