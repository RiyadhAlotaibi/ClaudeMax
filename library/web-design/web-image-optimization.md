---
id: web-image-optimization
title: Image optimization
category: web-design
tags: [images, avif, webp, srcset, lazy-loading, sharp]
summary: Serve fast sharp images with AVIF and WebP, srcset and sizes, lazy loading, correct dimensions and a sharp build script.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Image optimization

**Use when:** any site with photos: stores, portfolios, blogs. Images are usually the largest bytes on the page and the LCP element.

## Quick start
```html
<picture>
  <source type="image/avif" srcset="/img/hero-800.avif 800w, /img/hero-1600.avif 1600w, /img/hero-2400.avif 2400w" sizes="100vw">
  <source type="image/webp" srcset="/img/hero-800.webp 800w, /img/hero-1600.webp 1600w, /img/hero-2400.webp 2400w" sizes="100vw">
  <img src="/img/hero-1600.jpg" width="1600" height="900" alt="Linen collection on a sunlit table" fetchpriority="high" decoding="async">
</picture>

<!-- product grid thumbnail: 2 columns on phone, 4 on desktop -->
<img src="/p/12-600.avif" srcset="/p/12-400.avif 400w, /p/12-600.avif 600w, /p/12-900.avif 900w"
     sizes="(min-width: 1000px) 25vw, 50vw" width="600" height="750" alt="Linen overshirt, sand" loading="lazy" decoding="async">
```

## Snippet
```js
// scripts/images.mjs  -> npm i -D sharp (ask first)
import sharp from 'sharp';
import { readdir, mkdir } from 'node:fs/promises';
const SRC = 'assets/img', OUT = 'public/img', WIDTHS = [400, 800, 1600, 2400];
await mkdir(OUT, { recursive: true });
for (const file of (await readdir(SRC)).filter(f => /\.(jpe?g|png)$/i.test(f))) {
  const name = file.replace(/\.\w+$/, '');
  for (const w of WIDTHS) {
    const img = sharp(`${SRC}/${file}`).resize({ width: w, withoutEnlargement: true });
    await img.clone().avif({ quality: 50 }).toFile(`${OUT}/${name}-${w}.avif`);
    await img.clone().webp({ quality: 72 }).toFile(`${OUT}/${name}-${w}.webp`);
  }
}
console.log('done');
```
Run: `node scripts/images.mjs`.

## Core moves
- AVIF (quality 45 to 55) first, WebP (70 to 80) fallback, JPEG only as the last `src`.
- `sizes` must describe the rendered width; wrong `sizes` downloads images 2 to 4x too large.
- Always set `width` and `height` (intrinsic ratio) to prevent CLS; CSS can still make it fluid.
- `loading="lazy"` for everything below the fold; never on the hero or first product row.
- Max source width 2400 px for full bleed; 600 to 900 px for grid cards.
- Strip metadata (sharp does by default) and serve from a CDN with long cache.
- Icons and logos as SVG; run them through SVGO.

## Pitfalls
- Uploading 6 MB phone photos straight to the store: resize on upload or at build.
- CSS background images for content: invisible to screen readers and not prioritized; use `<img>`.
- Same image for 1x phone and 4K desktop: use `srcset`.

## Done when
- [ ] No image on the page over 250 KB (check DevTools Network, filter Img).
- [ ] Lighthouse shows no "Properly size images" or "Next-gen formats" warnings.
- [ ] All content images have meaningful alt text; decorative ones `alt=""`.
