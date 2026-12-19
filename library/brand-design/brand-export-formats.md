---
id: brand-export-formats
title: Export formats (SVG, PNG, WebP, AVIF, PDF/X)
category: brand-design
tags: [export, svg, png, webp, avif, pdf-x, compression]
summary: Pick the right file format for every use and export with commands and settings that keep quality high and files small.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Export formats

**Use when:** delivering design files for web, social, print or a client handoff.

## Format by use
| Use | Format | Settings |
| --- | --- | --- |
| Logo, icons, UI shapes | SVG | outlined text, svgo, `viewBox` only |
| Raster with transparency | PNG | 8-bit when possible, `oxipng -o 4` |
| Web photos | WebP or AVIF | WebP q 75 to 85, AVIF q 50 to 65 |
| Social posts | PNG (text-heavy), JPG q 90 (photos) | sRGB, exact size |
| Print | PDF/X-4 (or X-1a) | CMYK, bleed, fonts embedded |
| Editable handoff | source file (Figma link, .ai, .afdesign, .psd) | layers named |

## Quick start
```bash
# (ask first: install the tools via your package manager)
cwebp -q 82 hero.png -o hero.webp
avifenc --min 20 --max 35 hero.png hero.avif
oxipng -o 4 --strip safe logo.png
magick photo.jpg -resize 1600x -quality 82 -strip photo-1600.jpg
npx svgo logo.svg -o logo.min.svg
```
```html
<picture>
  <source type="image/avif" srcset="hero-800.avif 800w, hero-1600.avif 1600w">
  <source type="image/webp" srcset="hero-800.webp 800w, hero-1600.webp 1600w">
  <img src="hero-1600.jpg" sizes="100vw" width="1600" height="900" alt="..." loading="lazy">
</picture>
```

## Core moves
- Logo delivery pack: SVG + PDF (vector) + PNG at 512, 1024, 2048 px, in color, black and white versions.
- Always export web assets in sRGB and strip metadata.
- Provide 1x and 2x for raster UI images, or `srcset` widths 400, 800, 1600.
- PDF/X-4 keeps transparency and ICC profiles; PDF/X-1a flattens to CMYK for older print workflows. Ask the printer.
- Name files `brand-asset-variant-size.ext` (for example `cm-logo-mono-white-1024.png`).

## Pitfalls
- JPG for logos (artifacts and no transparency). Fix: SVG or PNG.
- RGB PDFs sent to print. Fix: convert to the printer's CMYK profile (see brand-print-bleed-cmyk).
- Huge 6 MB hero PNGs. Fix: WebP or AVIF at 1600 px wide, under 250 KB.

## Done when
- [ ] Each asset is in the right format for its use.
- [ ] Web images are compressed, sRGB and sized with `srcset`.
- [ ] Print PDFs are PDF/X with bleed and embedded fonts.
