---
id: brand-image-upscaling
title: Image upscaling
category: brand-design
tags: [upscale, real-esrgan, lanczos, vectorize, resolution]
summary: Enlarge photos with Real-ESRGAN or Lanczos, vectorize logos instead of upscaling, and check the real print resolution.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Image upscaling

**Use when:** an image is too small for print or a large banner, or a client only has a low-resolution logo.

## Decide first
- Logo, icon, flat graphic: do not upscale. Vectorize and rebuild (see brand-svg-logo-by-hand).
- Photo, up to 2x: Lanczos resize plus light sharpening is enough.
- Photo, 2x to 4x: AI super-resolution (Real-ESRGAN).
- Faces: AI upscalers can invent features; compare carefully and prefer milder models.

## Quick start
```python
from PIL import Image, ImageFilter
im = Image.open("photo.jpg")
big = im.resize((im.width * 2, im.height * 2), Image.LANCZOS)
big.filter(ImageFilter.UnsharpMask(radius=1.2, percent=60, threshold=2)).save("photo-2x.jpg", quality=94)
```
```bash
# Real-ESRGAN portable build (ask first: download the release zip from the official xinntao/Real-ESRGAN GitHub releases)
realesrgan-ncnn-vulkan -i photo.jpg -o photo-4x.png -n realesrgan-x4plus -s 4
realesrgan-ncnn-vulkan -i art.png -o art-4x.png -n realesrgan-x4plus-anime -s 4   # illustrations
# Vectorize a flat logo instead (ask first: pip install vtracer)
vtracer --input logo-small.png --output logo.svg --colormode color --filter_speckle 4
```

## Core moves
- Print resolution check: effective dpi = pixels / print inches. 300 for close viewing, 150 for posters, 72 to 100 for billboards.
- Upscale in one step to the final size, not repeated small steps.
- Remove JPEG artifacts before upscaling (Real-ESRGAN handles moderate artifacts itself).
- Keep the original; save upscaled output as PNG or high-quality JPEG (92+).
- Compare at 100 percent zoom: look for waxy skin, invented text and smeared patterns.

## Pitfalls
- Upscaling a 200 px logo for a shop sign. Fix: redraw as vector.
- Over-sharpening halos. Fix: unsharp percent 40 to 80, radius about 1.
- AI changing a person's face. Fix: use Lanczos for portraits or a face-aware model and check identity.

## Done when
- [ ] Method chosen by image type (vector, Lanczos or AI).
- [ ] Output meets the target effective dpi.
- [ ] No visible artifacts or invented details at 100 percent.
