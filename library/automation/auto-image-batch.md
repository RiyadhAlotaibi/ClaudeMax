---
id: auto-image-batch
title: Image batch processing
category: automation
tags: [images, imagemagick, webp, avif, resize, exif, sharp]
summary: Resize, convert to WebP or AVIF, compress and strip location data from many images at once with ImageMagick, sharp or Pillow.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Image batch processing

**Use when:** product photos for a store, screenshots for docs, or phone pictures need to be smaller, uniform and web-ready.

## Quick start (ImageMagick 7)
```bash
# winget install ImageMagick.ImageMagick / brew install imagemagick / apt install imagemagick   (ask first)
mkdir -p out
magick mogrify -path out -auto-orient -resize "1600x1600>" -strip -quality 82 *.jpg   # shrink only if larger
magick mogrify -path out -format webp -quality 80 *.png                               # PNG to WebP
magick in.jpg -resize 1200x630^ -gravity center -extent 1200x630 og.jpg               # exact crop for social cards
magick identify -format "%f %wx%h %b\n" out/*                                          # check results
```
`-path out` writes copies to `out/`; without it `mogrify` overwrites originals.

## Node (sharp)
```js
// npm i sharp   (ask first)
import sharp from 'sharp'; import { readdir, mkdir } from 'node:fs/promises';
await mkdir('out', { recursive: true });
for (const f of (await readdir('in')).filter(f => /\.(jpe?g|png)$/i.test(f))) {
  const base = f.replace(/\.\w+$/, '');
  await sharp(`in/${f}`).rotate().resize({ width: 1600, withoutEnlargement: true })
    .webp({ quality: 80 }).toFile(`out/${base}.webp`);
  await sharp(`in/${f}`).rotate().resize({ width: 1600, withoutEnlargement: true })
    .avif({ quality: 55 }).toFile(`out/${base}.avif`);
}
```

## Python (Pillow)
```python
from pathlib import Path
from PIL import Image, ImageOps
out = Path("out"); out.mkdir(exist_ok=True)
for p in Path("in").glob("*.jp*g"):
    im = ImageOps.exif_transpose(Image.open(p)); im.thumbnail((1600, 1600))
    im.save(out / f"{p.stem}.webp", "WEBP", quality=80)          # EXIF is not copied
```

## Core moves
- Targets: product and hero images 1600 to 2000 px long side, under 300 KB as WebP; thumbnails 400 to 600 px; quality 75 to 85 for JPEG and WebP, 45 to 60 for AVIF.
- `-strip` or re-encoding without EXIF removes GPS location; always strip before publishing personal photos.
- `-auto-orient` (or `rotate()` in sharp, `exif_transpose` in Pillow) fixes sideways phone photos before stripping EXIF.
- Generate responsive sizes in one pass: loop widths 480, 960, 1600 and name `name-960.webp` for `srcset`.
- Transparent PNG logos: keep PNG or WebP lossless (`-define webp:lossless=true`); JPEG has no transparency.
- Check savings: compare folder sizes before and after and report the percentage.

## Pitfalls
- `mogrify` without `-path` overwrites originals. Always write to a new folder.
- Upscaling small images makes them blurry; use `>` in ImageMagick or `withoutEnlargement`.
- CMYK JPEGs from print shops look wrong on the web; convert with `-colorspace sRGB`.

## Done when
- [ ] Outputs are in a separate folder and originals are untouched.
- [ ] Sizes, formats and quality match the target.
- [ ] Location metadata is stripped from published images.
- [ ] The space saved is reported.
