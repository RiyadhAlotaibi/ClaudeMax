---
name: design-system
description: The ClaudeMax house design language by Riyadh Alotaibi - ready CSS and JS (tokens, 10 themes including gold, royal gold, rose pink, emerald, mint, dark grape, soft dark, night green and noir, animated gradients, waves, mesh backgrounds, glass, luxury buttons, reveal and count-up motion, theme switcher). Use for any page, app screen, dashboard, report, slide or visual that should look premium.
---

<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# ClaudeMax design system

Assets in `skills/design-system/assets/` under the plugin root (two folders above this skill's base directory):

- `claudemax.css`: tokens, themes, layout, type, components, gradients, waves, motion. Copy it into the project.
- `claudemax.js`: scroll reveal, stagger, number count-up, magnetic buttons, theme switcher with View Transitions. About 2 KB, no dependencies.
- `palettes.json`: the 10 palettes as data (for apps, charts, video and brand work).

## The look

Riyadh's style, taken from RiyadhShop and his own projects:

- Calm luxury: lots of space, few strong elements, large serif display headlines with an italic accent word, a clean sans for everything else.
- Depth through soft gradients, slow moving mesh blobs and wave dividers, never flat gray boxes.
- Rounded cards (20 to 28 px), thin lines, gentle shadows, glass on dark themes.
- Motion that feels expensive: slow ease out (`cubic-bezier(.2,.7,.2,1)`), staggered reveals, nothing bouncy or flashy.
- Arabic is first class: RTL layouts, Arabic fonts paired with Latin fonts, no italic Arabic.
- No generic AI look: no purple-blue default gradients, no emoji icons, no stock "sparkle" symbols.

## Themes (`<html data-theme="...">`)

| Theme | Mood | Background, accent |
| --- | --- | --- |
| `shop` | RiyadhShop, warm ivory boutique | #ffffff, bronze #a47e4f |
| `night` | Riyadh's signature green on near black | #0f1311, lime #c8f58a, teal #22c9a0 |
| `gold` | Bright gold on cream | gold #c9a227 |
| `royal-gold` | Black and royal gold | #0c0a07, #d4af37 |
| `rose` | Soft pink luxury | rose #d6587a |
| `emerald` | Deep emerald | #0f7a55 |
| `mint` | Fresh mint | #2bb38a |
| `grape` | Dark grape | #140a14, orchid #b04ca0 |
| `soft-dark` | Soft dark blue gray | #1e2126, sky #9cc8ff |
| `noir` | Pure black, white type | #050505 |

## Building blocks

- Layout: `.cm` (on body), `.cm-container`, `.cm-section`, `.cm-grid`, `.cm-row`, `.cm-stack`.
- Type: `.cm-display` (with `<em>` for the accent word), `.cm-h1`, `.cm-h2`, `.cm-h3`, `.cm-lead`, `.cm-eyebrow`, `.cm-muted`, `.cm-gradient-text`.
- Components: `.cm-btn` with `.cm-btn-accent`, `.cm-btn-ghost`, `.cm-btn-gold`, `.cm-btn-sm`; `.cm-card`, `.cm-glass`, `.cm-surface`, `.cm-pill`, `.cm-kpi`.
- Backgrounds: `.cm-bg-grad`, `.cm-bg-accent`, `.cm-flow` (animated gradient), `.cm-mesh` (drifting blobs), `.cm-wave` (wave divider, add `.is-moving`), `.cm-shimmer`.
- Motion: `.cm-reveal` (fades up when visible), `.cm-stagger` (children one by one), `.cm-float`, `data-count="1250"` (counts up), `.cm-magnetic`, `[data-theme-switch]` (cycles themes, remembered).

Every token is a CSS variable (`--cm-bg`, `--cm-ink`, `--cm-accent`, `--cm-grad`, `--cm-radius`, `--cm-font`, `--cm-serif` and so on), so frameworks (Tailwind, React, Vue, Flutter, SwiftUI) can map them too.

## Recipe

```html
<html lang="ar" dir="rtl" data-theme="royal-gold">
<link rel="stylesheet" href="claudemax.css">
<body class="cm">
  <section class="cm-section cm-mesh">
    <div class="cm-container cm-stagger">
      <span class="cm-eyebrow cm-reveal">مجموعة جديدة</span>
      <h1 class="cm-display cm-reveal">فخامة <em>تليق</em> بك</h1>
      <a class="cm-btn cm-btn-gold cm-magnetic" href="#shop">تسوق الآن</a>
    </div>
  </section>
  <div class="cm-wave is-moving"></div>
  <script src="claudemax.js" defer></script>
</body>
```

Fonts come from `claudemax:fonts` (`node fonts.mjs css riyadhshop` prints the link and variables). For a full page start from the template in `claudemax:web`.

## Checks before handing over

Contrast at least 4.5:1 for text, focus rings visible, works at 360 px wide, motion off under `prefers-reduced-motion`, Arabic and English both look intentional.
