---
id: web-design-tokens
title: Design tokens with CSS variables
category: web-design
tags: [tokens, css-variables, design-system, theme, claudemax-css]
summary: Set up the ClaudeMax --cm-* token layer: colour, radius, shadow, ease and type tokens, plus semantic aliases components consume.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Design tokens with CSS variables

**Use when:** starting any house-style site, or converting a site with hardcoded colours into a themeable system.

## Quick start
```html
<html lang="en" data-theme="shop">
<link rel="stylesheet" href="claudemax.css"> <!-- canonical: skills/design-system/assets/claudemax.css -->
```

## Snippet
```css
/* layer 1: the 11 house tokens every theme sets */
:root, [data-theme="shop"] {
  --cm-bg: #ffffff;  --cm-surface: #f7f7f5;  --cm-ink: #141414;  --cm-muted: #74726d;  --cm-line: #ebe9e4;
  --cm-accent: #a47e4f;  --cm-accent-2: #d9b98c;
  --cm-grad: linear-gradient(135deg, #a47e4f 0%, #e3c9a1 100%);
  --cm-radius: 18px;
  --cm-shadow: 0 10px 30px -12px rgba(20,20,20,.12), 0 2px 6px rgba(20,20,20,.04);
  --cm-ease: cubic-bezier(.2,.7,.2,1);
}
[data-theme="night"] {
  --cm-bg: #0F1311;  --cm-surface: #161C19;  --cm-ink: #EEF5EF;  --cm-muted: #93A39A;  --cm-line: #25302B;
  --cm-accent: #C8F58A;  --cm-accent-2: #22C9A0;
  --cm-grad: linear-gradient(135deg, #C8F58A 0%, #22C9A0 100%);
  --cm-shadow: 0 20px 50px -20px rgba(0,0,0,.6);
}
/* layer 2: shared scales (not themed) */
:root {
  --cm-font: "Inter", system-ui, -apple-system, "Segoe UI", sans-serif;
  --cm-font-display: "Instrument Serif", Georgia, serif;
  --cm-radius-sm: 12px; --cm-radius-lg: 28px; --cm-pill: 999px;
  --cm-dur: .35s;
}
:lang(ar) { --cm-font: "IBM Plex Sans Arabic", "Inter", system-ui, sans-serif; --cm-font-display: "IBM Plex Sans Arabic", serif; }
/* layer 3: semantic aliases for components */
:root { --btn-bg: var(--cm-ink); --btn-fg: var(--cm-bg); --card-bg: var(--cm-bg); --focus: var(--cm-accent); }
body { background: var(--cm-bg); color: var(--cm-ink); font-family: var(--cm-font); }
```

## Theme list
`shop` (white + warm bronze, default), `night` (lime #C8F58A + green #22C9A0 on #0F1311), `gold`, `royal-gold`, `rose`, `emerald`, `mint`, `grape`, `soft-dark`, `noir`. Each theme overrides only layer 1. Example:
```css
[data-theme="rose"] { --cm-bg: #fff8f9; --cm-surface: #fdeef1; --cm-ink: #2a1218; --cm-muted: #8a6870; --cm-line: #f5dbe1;
  --cm-accent: #d9567a; --cm-accent-2: #f4a6bb; --cm-grad: linear-gradient(135deg, #d9567a, #f4a6bb); }
```

## Core moves
- Three layers: house tokens (themed), scales (fixed), semantic aliases (per component). Components read layer 3 or 1, never raw hex.
- Derive tints with `color-mix(in srgb, var(--cm-accent) 15%, transparent)` instead of adding more tokens.
- Status colours (success, danger, warn) stay fixed across light themes; give dark themes lighter variants.
- Keep the token file under 4 KB; load it before component CSS.
- Read tokens in JS with `getComputedStyle(document.documentElement).getPropertyValue('--cm-accent').trim()`.
- Export to Figma or Tailwind from one JSON source if the team needs it (see `web-tailwind-house-tokens`).

## Pitfalls
- Hex values sprinkled in components: theme switching breaks. Grep for `#[0-9a-f]{3,6}` outside the token file.
- Naming tokens by colour (`--brown`): name by role (`--cm-accent`).
- Gradient tokens used for text on light themes without a contrast check.

## Done when
- [ ] Switching `data-theme` restyles every component with no hardcoded colour left.
- [ ] All 10 themes pass 4.5:1 for `--cm-ink` on `--cm-bg` and `--cm-muted` on `--cm-bg`.
- [ ] Arabic pages pick up IBM Plex Sans Arabic via `:lang(ar)`.
