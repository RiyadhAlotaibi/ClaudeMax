---
id: web-accessibility-aa
title: Accessibility AA checklist
category: web-design
tags: [accessibility, wcag, a11y, contrast, keyboard, screen-reader]
summary: Ship WCAG 2.2 AA sites: semantic landmarks, contrast, focus, keyboard paths, forms, motion, with axe and manual test commands.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Accessibility AA checklist

**Use when:** before launch of any page, and whenever a component is built. AA is the legal baseline in many markets and simply good UX.

## Quick start
```bash
npx @axe-core/cli http://localhost:3000 --exit        # (ask first) downloads the axe CLI
npx lighthouse http://localhost:3000 --only-categories=accessibility --view   # (ask first)
```

## Snippet
```html
<body>
  <a class="skip" href="#main">Skip to content</a>
  <header>...<nav aria-label="Main">...</nav></header>
  <main id="main" tabindex="-1">
    <h1>One h1 per page</h1>
  </main>
  <footer>...</footer>
</body>
```
```css
.skip { position: absolute; inset-inline-start: 12px; top: -60px; z-index: 999; padding: 10px 18px; border-radius: 999px;
  background: var(--cm-ink); color: var(--cm-bg); transition: top .2s; }
.skip:focus { top: 12px; }
:focus-visible { outline: 2px solid var(--cm-accent); outline-offset: 3px; }
@media (prefers-reduced-motion: reduce) { *, *::before, *::after { animation-duration: .01ms !important; animation-iteration-count: 1 !important; transition-duration: .01ms !important; scroll-behavior: auto !important; } }
.sr-only { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
```

## Checklist (WCAG 2.2 AA)
- Perceivable: text contrast 4.5:1 (3:1 for 24 px+ or 19 px bold), UI and focus indicators 3:1; images have `alt` (empty for decorative); video has captions.
- Operable: everything works by keyboard; visible focus; no traps; skip link; targets at least 24 x 24 px (aim for 44); no content flashing more than 3 times per second.
- Understandable: `lang` on `<html>` and on foreign phrases; labels on every input; errors described in text with how to fix; consistent navigation.
- Robust: valid landmarks (`header`, `nav`, `main`, `footer`); native elements before ARIA; name, role and state exposed (`aria-expanded`, `aria-pressed`, `aria-current`).
- Motion: honour `prefers-reduced-motion`; autoplaying content over 5 s has pause.
- Zoom: works at 200% zoom and at 320 px width without horizontal scroll (reflow).

## Core moves
- Native first: `button`, `a`, `details`, `dialog`, `input type=...` give semantics for free.
- Headings in order (h1 then h2 then h3), used for structure not size.
- Test manually: Tab through the page, use NVDA (Windows) or VoiceOver (macOS: Cmd+F5).
- Check contrast of `--cm-muted` and accent text in every theme; light accents (lime) are for backgrounds, not small text on white.
- Live regions (`aria-live="polite"`) for cart counts, toasts and async results.

## Pitfalls
- `outline: none` with no replacement.
- `aria-label` on a `div` with no role: ignored. Use a real element.
- Placeholder used as label, and grey placeholder at 2:1 contrast.
- Hover-only menus and tooltips.

## Done when
- [ ] axe reports 0 serious or critical issues.
- [ ] Lighthouse Accessibility 95+ on key pages.
- [ ] Full keyboard walkthrough of the main task succeeds.
- [ ] Screen reader announces page title, landmarks, headings and form errors.
