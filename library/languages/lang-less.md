---
id: lang-less
title: Less
category: languages
tags: [less, css-preprocessor, lessc, mixins, ant-design, theming]
summary: Maintain Less stylesheets with lessc 4: variables, mixins, guards, maps and the parens-division math mode, safely and predictably.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Less

**Use when:** a project uses Less (older Bootstrap 3, Ant Design v4 themes, legacy admin panels) and needs fixes, theming or migration planning.

## Quick start
```bash
npm i -D less                          # (ask first)
npx lessc src/main.less dist/main.css --source-map
npx lessc --math=parens-division src/main.less out.css    # Less 4 default math mode
npx lessc --lint src/main.less         # syntax check only
```

## Snippet
```less
// tokens.less
@accent: #0f9d76;
@radius: 18px;
@space: 16px;
@theme: {
  gold: #c9a227;
  rose: #e0567f;
}

// mixins.less
.card-shadow(@depth: 1) when (@depth >= 1) {
  box-shadow: 0 (@depth * 2px) (@depth * 8px) fade(#000, 12%);
}
.button-variant(@color) {
  background: @color;
  color: contrast(@color, #111, #fff);
  &:hover { background: darken(@color, 6%); }
}

// main.less
@import (reference) "tokens.less";
@import "mixins.less";

.card {
  padding: (@space * 1.5);
  border-radius: @radius;
  .card-shadow(2);
  width: ~"calc(100% - @{space})";      // escape so Less does not evaluate calc
}
.btn-primary { .button-variant(@accent); }
.btn-gold    { .button-variant(@theme[gold]); }
```

## Core moves
- Variables use `@name`; interpolate in selectors and strings with `@{name}`.
- Mixins with parameters and defaults: `.m(@a: 1)`; guards add conditions: `when (iscolor(@c))`.
- Maps (Less 3.5+): define a detached ruleset and read with `@map[key]`.
- `@import (reference)` pulls in variables and mixins without emitting their CSS.
- Color functions: `fade`, `darken`, `lighten`, `mix`, `contrast`.
- Use `~"..."` escaping for values Less must not compute (`calc`, vendor hacks).

## Pitfalls
- Less 4 only divides inside parentheses: `@a / 2` outputs literally; write `(@a / 2)` or `./`.
- Variables are lazily evaluated and the last definition in scope wins, even if defined later in the file.
- Inline JavaScript evaluation (backticks) is disabled by default since Less 3; do not enable it for untrusted input.
- Mixins defined with `()` are not output; without `()` the class itself is also emitted to CSS.
- Moving off Less? Convert tokens to CSS custom properties first, then components one by one.

## Done when
- [ ] `lessc` compiles with no errors and the intended math mode.
- [ ] Output diffed against the previous build for unintended changes.
- [ ] No `javascriptEnabled: true` in the build config.
- [ ] Theme values exposed as CSS variables for runtime switching.
