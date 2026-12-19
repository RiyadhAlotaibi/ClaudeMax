---
id: type-font-loading-performance
title: Font loading performance
category: typography
tags: [performance, font-display, preload, subsetting, pyftsubset, woff2, cls]
summary: Load web fonts fast with self-hosted WOFF2, preload, font-display, unicode-range, Arabic-safe subsetting and fallback metric overrides.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Font loading performance

**Use when:** pages show invisible text, layout shifts when fonts arrive, or fonts are a large share of page weight (common with Arabic fonts).

## Quick start
```bash
# Subset to Arabic + basic Latin, keep all OpenType layout features (ask first: pip install fonttools brotli)
pyftsubset IBMPlexSansArabic-Regular.ttf \
  --unicodes="U+0000-00FF,U+0600-06FF,U+0750-077F,U+08A0-08FF,U+FB50-FDFF,U+FE70-FEFF,U+200C-200F,U+20C1" \
  --layout-features='*' --flavor=woff2 --output-file=plex-ar-400.woff2
```
```html
<link rel="preload" href="/fonts/plex-ar-400.woff2" as="font" type="font/woff2" crossorigin>
<style>
@font-face { font-family:"IBM Plex Sans Arabic"; src:url(/fonts/plex-ar-400.woff2) format("woff2");
  font-weight:400; font-display:swap;
  unicode-range:U+0600-06FF,U+0750-077F,U+08A0-08FF,U+FB50-FDFF,U+FE70-FEFF,U+200C-200F; }
/* Fallback tuned to the web font's metrics to reduce layout shift */
@font-face { font-family:"Plex Fallback"; src:local("Arial"); size-adjust:104%; ascent-override:100%; descent-override:45%; line-gap-override:0%; }
body { font-family:"Inter","IBM Plex Sans Arabic","Plex Fallback",sans-serif; }
</style>
```

## Core moves
- Self-host WOFF2 from your own domain; it avoids an extra connection and gives cache control (`Cache-Control: public, max-age=31536000, immutable`).
- Preload only the 1 or 2 files used above the fold; preloading everything delays other resources.
- `font-display: swap` for text, `optional` for non-critical decorative fonts on slow networks.
- Keep Arabic shaping features: `init`, `medi`, `fina`, `isol`, `rlig`, `calt`, `liga`, `mark`, `mkmk`, `kern`, `ccmp`, `locl`. `--layout-features='*'` keeps them all.
- Budget: aim for under about 150 KB of fonts on first load; each weight is a separate file unless variable.
- Google Fonts: add `&display=swap`; for a logo or headline with fixed text use `&text=` to download only those glyphs.
- Measure with Lighthouse (CLS, LCP) and DevTools Network filtered by Font.

## Pitfalls
- Subsetting Arabic by listing only base letters, dropping presentation forms and features. Fix: include the ranges above and keep layout features.
- Missing `crossorigin` on preload, so the font downloads twice. Fix: always add `crossorigin`.
- Five weights of two families. Fix: 3 to 4 files total, or one variable file.

## Done when
- [ ] Fonts are WOFF2, subset, self-hosted with long cache headers.
- [ ] Critical fonts are preloaded with `crossorigin`.
- [ ] CLS from fonts near zero in Lighthouse.
- [ ] Arabic shaping verified after subsetting.
