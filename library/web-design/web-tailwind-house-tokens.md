---
id: web-tailwind-house-tokens
title: Tailwind with the house tokens
category: web-design
tags: [tailwind, tailwind-v4, tokens, utilities, theme, components]
summary: Map the --cm-* tokens into Tailwind v4 with @theme inline so utilities like bg-cm-bg and text-cm-accent follow data-theme switching.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Tailwind with the house tokens

**Use when:** the project uses Tailwind but must look like the ClaudeMax house style and support all `data-theme` themes.

## Quick start
```bash
npm i -D tailwindcss @tailwindcss/vite     # (ask first)
```
```ts
// vite.config.ts
import tailwindcss from '@tailwindcss/vite';
export default { plugins: [tailwindcss()] };
```

## Snippet
```css
/* src/app.css */
@import "tailwindcss";
@import "./claudemax.css";              /* defines --cm-* per data-theme */

@custom-variant dark (&:where([data-theme=night], [data-theme=soft-dark], [data-theme=noir], [data-theme=grape], [data-theme=royal-gold]) *);

@theme inline {
  --color-cm-bg: var(--cm-bg);
  --color-cm-surface: var(--cm-surface);
  --color-cm-ink: var(--cm-ink);
  --color-cm-muted: var(--cm-muted);
  --color-cm-line: var(--cm-line);
  --color-cm-accent: var(--cm-accent);
  --color-cm-accent-2: var(--cm-accent-2);
  --radius-cm: var(--cm-radius);
  --shadow-cm: var(--cm-shadow);
  --ease-cm: var(--cm-ease);
  --font-sans: "Inter", system-ui, sans-serif;
  --font-serif: "Instrument Serif", Georgia, serif;
  --font-arabic: "IBM Plex Sans Arabic", system-ui, sans-serif;
}

@layer components {
  .btn { @apply inline-flex h-[46px] items-center justify-center gap-2 rounded-full border border-cm-ink bg-cm-ink px-[22px]
    text-[14.5px] font-medium text-cm-bg transition duration-200 ease-cm hover:-translate-y-px hover:shadow-cm
    focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-cm-accent; }
  .btn.ghost { @apply border-cm-line bg-transparent text-cm-ink hover:border-cm-ink hover:shadow-none; }
}
```
```html
<html lang="en" data-theme="shop">
<section class="bg-cm-bg text-cm-ink px-6 py-24 text-center">
  <h1 class="font-serif text-[clamp(44px,7vw,96px)] leading-none tracking-tight">Crafted for <em class="text-cm-accent">everyday</em> luxury</h1>
  <p class="mx-auto mt-5 max-w-[56ch] text-lg text-cm-muted">One line that names the outcome.</p>
  <div class="mt-8 flex justify-center gap-3"><a class="btn" href="/start">Get started</a><a class="btn ghost" href="/demo">Demo</a></div>
  <div class="mx-auto mt-14 max-w-4xl rounded-[28px] border border-cm-line bg-cm-surface p-6 shadow-cm">...</div>
</section>
```

## Core moves
- `@theme inline` keeps the utility pointing at the live CSS variable, so changing `data-theme` restyles everything at runtime.
- Name utilities with the `cm` prefix (`bg-cm-surface`) so house tokens never collide with Tailwind's palette.
- Logical utilities for RTL: `ms-4`, `me-4`, `ps-6`, `pe-6`, `start-3`, `end-3`, `text-start`; plus `rtl:` and `ltr:` variants for transforms.
- Tints: `bg-cm-accent/15` works because Tailwind v4 uses `color-mix` for opacity; gradients: `bg-(image:--cm-grad)`.
- Keep `@apply` to a few primitives (btn, input, card); compose the rest in markup.
- Arabic: `:lang(ar) { font-family: var(--font-arabic); }` or `lang-ar:font-arabic` with a custom variant.

## Pitfalls
- Hardcoding `bg-white` and `text-black`: breaks dark themes. Use `bg-cm-bg` and `text-cm-ink`.
- Using `@theme` without `inline` for var references: the utility resolves at the wrong scope.
- `dark:` variant relying on the media query only: the custom variant above ties it to dark themes.
- Arbitrary values everywhere (`p-[13px]`): stick to the spacing scale.

## Done when
- [ ] Switching `data-theme` on `<html>` recolours every Tailwind utility using `cm-*`.
- [ ] No `bg-white`, `text-black` or raw hex left in templates (`grep -rnE "bg-white|text-black|#[0-9a-f]{6}" src`).
- [ ] RTL layout correct using logical utilities.
