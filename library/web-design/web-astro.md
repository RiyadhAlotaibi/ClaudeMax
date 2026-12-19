---
id: web-astro
title: Astro in the house style
category: web-design
tags: [astro, static-site, islands, content-collections, markdown, i18n]
summary: Build fast content sites with Astro: base layout with house tokens, content collections for blog, islands for interactivity, i18n routes.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Astro in the house style

**Use when:** content-first sites (marketing, portfolio, blog, docs, landing pages) where most pages are static and need near-zero JS.

## Quick start
```bash
npm create astro@latest riyadh-site -- --template minimal --typescript strict   # (ask first)
cd riyadh-site && npm run dev
```
Put `claudemax.css` in `src/styles/` and fonts in `public/fonts/`.

## Snippet
```astro
---
// src/layouts/Base.astro
import '../styles/claudemax.css';
interface Props { title: string; description?: string; lang?: 'en' | 'ar'; theme?: string }
const { title, description = 'ClaudeMax site', lang = 'en', theme = 'shop' } = Astro.props;
const canonical = new URL(Astro.url.pathname, Astro.site);
---
<html lang={lang} dir={lang === 'ar' ? 'rtl' : 'ltr'} data-theme={theme}>
  <head>
    <meta charset="utf-8" /><meta name="viewport" content="width=device-width,initial-scale=1" />
    <title>{title}</title><meta name="description" content={description} />
    <link rel="canonical" href={canonical} />
    <link rel="preload" href="/fonts/InstrumentSerif-Regular.woff2" as="font" type="font/woff2" crossorigin />
  </head>
  <body><slot name="header" /><main id="main"><slot /></main><slot name="footer" /></body>
</html>
```
```ts
// src/content.config.ts
import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({ title: z.string(), date: z.coerce.date(), cover: z.string().optional(), lang: z.enum(['en', 'ar']).default('en') }),
});
export const collections = { blog };
```
```astro
---
// src/pages/blog/[id].astro
import { getCollection, render } from 'astro:content';
import Base from '../../layouts/Base.astro';
export async function getStaticPaths() {
  return (await getCollection('blog')).map(post => ({ params: { id: post.id }, props: { post } }));
}
const { post } = Astro.props; const { Content } = await render(post);
---
<Base title={post.data.title} lang={post.data.lang}><article class="post prose"><h1>{post.data.title}</h1><Content /></article></Base>
```

## Core moves
- Pages ship zero JS unless a component has a `client:*` directive; use `client:visible` for below-fold widgets.
- Plain `<script>` tags in `.astro` files are bundled and deduped; enough for menus, tabs and toasts from this library.
- Content collections validate frontmatter with zod, so a bad date fails the build, not production.
- i18n: `i18n: { defaultLocale: 'en', locales: ['en', 'ar'] }` in `astro.config.mjs`, pages under `src/pages/ar/`.
- `@astrojs/sitemap` (ask first to install) plus `site` in config generates the sitemap.
- Images: `import { Image } from 'astro:assets'` outputs AVIF/WebP with dimensions.
- Deploy static output (`dist/`) to Cloudflare Pages, Netlify or GitHub Pages.

## Pitfalls
- `client:load` on everything: you rebuilt an SPA. Default to no directive.
- `set:html` with untrusted content: XSS. Only for trusted markdown output.
- Forgetting `site` in config: canonical and sitemap URLs break.

## Done when
- [ ] `npm run build` succeeds and pages have 0 KB JS unless interactive.
- [ ] Blog posts validated by the collection schema.
- [ ] Arabic pages under `/ar/` render RTL.
