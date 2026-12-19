---
id: lang-html
title: HTML
category: languages
tags: [html, semantic, accessibility, seo, rtl, forms]
summary: Write semantic, accessible, fast HTML with correct head metadata, RTL support, real forms and validator-clean markup.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# HTML

**Use when:** building or fixing page markup for landing pages, store pages and forms, where structure, accessibility and SEO matter. Styling lives in `lang-css`; the house look is in the `web-` playbooks.

## Quick start
```bash
npx html-validate "src/**/*.html"            # (ask first) fetches the tool
npx vnu-jar src/index.html                    # W3C Nu validator (needs Java)
npx lighthouse http://localhost:5173 --only-categories=accessibility,seo,performance
```

## Snippet
```html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>متجر الرياض | العطور</title>
  <meta name="description" content="عطور فاخرة بشحن سريع داخل السعودية.">
  <link rel="canonical" href="https://example.com/perfumes">
  <link rel="preload" href="/fonts/ibm-plex-arabic.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="/styles.css">
  <script type="module" src="/app.js"></script>
</head>
<body>
  <a class="skip" href="#main">تخطي إلى المحتوى</a>
  <header><nav aria-label="الرئيسية"><a href="/" aria-current="page">الرئيسية</a></nav></header>
  <main id="main">
    <h1>العطور</h1>
    <img src="/img/oud-800.webp" srcset="/img/oud-400.webp 400w, /img/oud-800.webp 800w"
         sizes="(max-width: 600px) 100vw, 50vw" width="800" height="600"
         alt="زجاجة عود ذهبية" loading="lazy" decoding="async">
    <form action="/subscribe" method="post">
      <label for="email">البريد الإلكتروني</label>
      <input id="email" name="email" type="email" autocomplete="email" required>
      <button type="submit">اشترك</button>
    </form>
  </main>
  <footer><small>&copy; 2026</small></footer>
</body>
</html>
```

## Core moves
- One `h1` per page, then `h2`/`h3` in order; landmarks `header`, `nav`, `main`, `footer`.
- Set `lang` and `dir` on `<html>`; mark mixed-direction snippets with `<bdi>` or `dir="auto"`.
- Every image has `alt` (empty `alt=""` for decoration) plus `width` and `height` to stop layout shift.
- Buttons do actions (`<button>`), links navigate (`<a href>`); never a clickable `<div>`.
- Every input has a `<label for>`, a fitting `type`, and `autocomplete`.
- Native elements first: `<dialog>`, `<details>`, `<input type="date">` before custom widgets.
- Lazy-load below-the-fold images; never lazy-load the hero image (it is the LCP element).

## Pitfalls
- Missing viewport meta makes mobile pages render at desktop width.
- `target="_blank"` on untrusted links: add `rel="noopener noreferrer"`.
- ARIA on top of the wrong element (`role="button"` on a div) still lacks keyboard support; use the real element.
- Inline `onclick` handlers block a strict Content-Security-Policy; attach listeners in JS.
- Placeholder text is not a label; it disappears and has low contrast.

## Done when
- [ ] Validator reports zero errors.
- [ ] Lighthouse accessibility and SEO scores are 95 or higher.
- [ ] Page is usable with keyboard only (Tab, Shift+Tab, Enter, Esc).
- [ ] Title, description and canonical are unique per page.
