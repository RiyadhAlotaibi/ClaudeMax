---
id: lang-css
title: CSS
category: languages
tags: [css, layout, grid, flexbox, responsive, rtl, animation]
summary: Write modern, maintainable CSS: custom properties, grid and flex, clamp, container queries, logical properties for RTL, cascade layers.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# CSS

**Use when:** styling any web page or component, fixing layout bugs, making a design responsive or RTL-ready. For the ClaudeMax look, pair with the `web-` playbooks and `claudemax.css` tokens.

## Quick start
```bash
npm i -D stylelint stylelint-config-standard    # (ask first)
npx stylelint "src/**/*.css" --fix
```

## Snippet
```css
@layer reset, tokens, components, utilities;

@layer tokens {
  :root {
    --cm-accent: #b07a4f;
    --cm-radius: 18px;
    --cm-ease: cubic-bezier(.2, .7, .2, 1);
    --space: clamp(1rem, 0.6rem + 1.5vw, 2rem);
    color-scheme: light dark;
  }
}

@layer components {
  .cards {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(min(100%, 260px), 1fr));
    gap: var(--space);
    container-type: inline-size;
  }
  .card {
    padding-inline: var(--space);           /* left/right that flips in RTL */
    border-radius: var(--cm-radius);
    transition: transform .4s var(--cm-ease), box-shadow .4s var(--cm-ease);
  }
  .card:hover { transform: translateY(-4px); }
  .card:has(img) { padding-block-start: 0; }
  @container (min-width: 420px) {
    .card { display: grid; grid-template-columns: 120px 1fr; }
  }
}

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { transition-duration: .01ms !important; animation-duration: .01ms !important; }
}
```

## Core moves
- Design tokens as custom properties on `:root`; theme by overriding them under `[data-theme="night"]`.
- Grid for two-dimensional layout, flex for one row or column; `gap` instead of margins between items.
- Fluid sizes with `clamp(min, preferred, max)`; avoid long breakpoint ladders.
- Logical properties (`margin-inline-start`, `inset-inline-end`, `padding-block`) make RTL Arabic work without overrides.
- Container queries (`container-type: inline-size` plus `@container`) so components adapt to their slot.
- `@layer` sets cascade order explicitly; keep specificity low with single classes.
- Animate only `transform` and `opacity` for smooth 60 fps motion.

## Pitfalls
- `100vh` on mobile includes browser chrome; use `100dvh`.
- `margin-left` and `left` do not flip in RTL; use logical equivalents.
- Fixed heights on text containers overflow with Arabic or larger fonts; let content size them.
- `!important` wars come from specificity creep; fix with layers and flatter selectors.
- Images without `aspect-ratio` or width and height cause layout shift (CLS).
- Contrast below 4.5:1 for body text fails WCAG AA.

## Done when
- [ ] `stylelint` is clean.
- [ ] Layout checked at 360, 768 and 1440 px widths and in `dir="rtl"`.
- [ ] Reduced-motion preference respected.
- [ ] Text contrast meets 4.5:1 (3:1 for large text).
