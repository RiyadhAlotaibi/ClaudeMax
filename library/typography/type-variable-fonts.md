---
id: type-variable-fonts
title: Variable fonts
category: typography
tags: [variable-fonts, wght, opsz, axes, fonttools, css]
summary: Load, style, animate and pin instances of variable fonts, using registered and custom axes correctly in CSS and fontTools.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Variable fonts

**Use when:** a font ships one file with axes (weight, width, optical size, slant or custom axes) and you want fine control, smaller downloads or animation.

## Quick start
```css
@font-face {
  font-family: "Cairo VF";
  src: url("/fonts/Cairo[slnt,wght].woff2") format("woff2-variations"), url("/fonts/Cairo[slnt,wght].woff2") format("woff2");
  font-weight: 200 1000;        /* declare the range */
  font-style: oblique -11deg 11deg;
  font-display: swap;
}
h1 { font-family: "Cairo VF"; font-weight: 850; }                 /* high-level property */
.tag { font-variation-settings: "slnt" -8; }                       /* only when no CSS property exists */
```
```bash
# Inspect axes and pin a static instance (ask first: pip install fonttools brotli)
python -c "from fontTools.ttLib import TTFont; print([(a.axisTag,a.minValue,a.maxValue) for a in TTFont('Inter[opsz,wght].ttf')['fvar'].axes])"
fonttools varLib.instancer "Inter[opsz,wght].ttf" wght=600 opsz=14 -o Inter-SemiBold-Text.ttf
fonttools varLib.instancer "Inter[opsz,wght].ttf" wght=400:700 -o Inter-400-700.ttf   # limit range
```

## Registered axes and CSS
| Axis | CSS property |
| --- | --- |
| `wght` | `font-weight` |
| `wdth` | `font-stretch` (percent) |
| `opsz` | `font-optical-sizing: auto` |
| `slnt` | `font-style: oblique Xdeg` |
| `ital` | `font-style: italic` |
| custom (uppercase, e.g. `HEXP`) | `font-variation-settings` only |

## Core moves
- Prefer high-level properties; `font-variation-settings` overrides everything and does not inherit per-axis.
- Declare ranges in `@font-face` or the browser clamps weights to 400.
- Animate weight for hover or loading effects: `transition: font-weight .3s cubic-bezier(.2,.7,.2,1)`.
- Limit axis ranges with the instancer to cut file size when you only use part of the range.
- Google Fonts CSS2 API: ranges use `..` (`wght@200..1000`), multiple axes alphabetical with lowercase first.

## Pitfalls
- Setting `font-variation-settings: "wght" 700` and later `font-weight: 400` with no effect. Fix: use one method consistently.
- Missing range in `@font-face`, so 600 renders as 400 bold-synthesized. Fix: `font-weight: 100 900`.
- Shipping full multi-axis files for two weights. Fix: instance or subset.

## Done when
- [ ] Axis ranges declared in `@font-face`.
- [ ] Registered axes controlled through CSS properties.
- [ ] File trimmed to used ranges.
