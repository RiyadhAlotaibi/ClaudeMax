---
id: lang-sass
title: Sass/SCSS
category: languages
tags: [sass, scss, css-preprocessor, dart-sass, modules, design-tokens]
summary: Structure styles in SCSS with Dart Sass modules (@use and @forward), maps, mixins and math, without deprecated @import.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Sass/SCSS

**Use when:** a project already uses SCSS (Bootstrap themes, Angular, older React apps) or needs loops, maps and mixins to generate CSS.

## Quick start
```bash
npm i -D sass                         # (ask first) Dart Sass, the only maintained implementation
npx sass src/scss/main.scss dist/main.css --style=compressed --source-map
npx sass --watch src/scss:dist/css
npx sass --fatal-deprecation=import src/scss/main.scss out.css   # fail on @import
```

## Snippet
```scss
// _tokens.scss
$themes: (
  gold:    (accent: #c9a227, bg: #fffaf0),
  emerald: (accent: #0f9d76, bg: #f2fbf7),
  rose:    (accent: #e0567f, bg: #fff5f8),
);
$radius: 18px !default;

// _mixins.scss
@use "sass:math";
@mixin fluid($prop, $min, $max, $from: 360px, $to: 1440px) {
  $slope: math.div($max - $min, $to - $from);
  #{$prop}: clamp(#{$min}, #{$min - $slope * $from} + #{$slope * 100}vw, #{$max});
}

// main.scss
@use "sass:map";
@use "tokens" as t with ($radius: 22px);
@use "mixins" as m;

@each $name, $theme in t.$themes {
  [data-theme="#{$name}"] {
    --cm-accent: #{map.get($theme, accent)};
    --cm-bg: #{map.get($theme, bg)};
  }
}

.btn {
  border-radius: t.$radius;
  @include m.fluid(font-size, 14px, 18px);
  &:hover { filter: brightness(1.05); }
}
```

## Core moves
- Files starting with `_` are partials; load them with `@use "tokens"` (namespaced) and re-export with `@forward`.
- Configure library defaults with `@use "lib" with ($var: value)` against `!default` variables.
- Built-in modules: `sass:math` (`math.div`), `sass:map`, `sass:color` (`color.adjust`, `color.mix`), `sass:list`, `sass:string`.
- Emit runtime theming as CSS custom properties; Sass variables are compile-time only.
- Use `%placeholder` with `@extend` sparingly; mixins are more predictable.
- Keep nesting to 3 levels at most; `&` for states and BEM modifiers (`&--primary`).

## Pitfalls
- `@import` is deprecated since Dart Sass 1.80 and will be removed; migrate with `npx sass-migrator module --migrate-deps main.scss`.
- `/` for division is deprecated; use `math.div` or `calc()`.
- `node-sass` and LibSass are dead and fail on new Node versions; switch to `sass`.
- Deep nesting creates long, high-specificity selectors that are hard to override.
- Global color functions like `darken()` are deprecated in favour of `color.adjust` and `color.scale`.

## Done when
- [ ] Build passes with no deprecation warnings (`--fatal-deprecation=import` succeeds).
- [ ] No `@import` left in project files.
- [ ] Compiled CSS size checked and source maps generated for dev.
- [ ] Themes switch at runtime through custom properties.
