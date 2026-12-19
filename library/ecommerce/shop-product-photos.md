---
id: shop-product-photos
title: Product Photography and Image Specs
category: ecommerce
tags: [product-photos, images, webp, imagemagick, specs, marketplace]
summary: Shoot, edit and export product images to consistent specs for stores and marketplaces, with batch resize and WebP/AVIF commands.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Product Photography and Image Specs

**Use when:** preparing product images for a store, Amazon.sa or Noon, or fixing a catalogue with inconsistent photos.

## Quick start
House master spec:
```text
Master:   2000 x 2000 px, sRGB, JPEG quality 90, white #FFFFFF or brand surface #FAF7F2
Product:  fills 80 to 85% of the frame, centred, soft shadow allowed
Store:    1200 x 1200 WebP quality 80 (about 60 to 150 KB), plus 600 x 600 for cards
Shots:    front, back, side, detail/texture, scale (in hand or worn), packaging, lifestyle
Video:    10 to 20 s, 1080 x 1080 or 1080 x 1920, MP4 H.264, under 10 MB
```
Batch normalise with ImageMagick (ask first to install: `winget install ImageMagick.ImageMagick`):
```bash
mkdir -p out
for f in raw/*.jpg; do
  n=$(basename "$f" .jpg)
  magick "$f" -auto-orient -fuzz 6% -trim +repage -resize 1700x1700 \
    -background white -gravity center -extent 2000x2000 -colorspace sRGB -quality 90 "out/$n.jpg"
  magick "out/$n.jpg" -resize 1200x1200 -quality 80 "out/$n.webp"
done
```
Node alternative (ask first): `npm i sharp`
```javascript
import sharp from "sharp";
await sharp("out/oud.jpg").resize(1200, 1200).avif({ quality: 55 }).toFile("out/oud.avif");
```

## Core moves
- Amazon main image rule: pure white background (RGB 255,255,255), product fills about 85%, at least 1000 px on the longest side for zoom, no text or watermarks.
- Noon and other marketplaces publish their own image rules; check the seller guidelines before shooting and keep the 2000 px master so any spec can be exported.
- Lighting at home: two softboxes at 45 degrees or a window plus a white foam board, phone on a tripod, lock exposure and white balance.
- Same angle, distance and background for every product in a category; consistency looks premium.
- File names describe the product for SEO: `oud-royal-100ml-front.webp`, not `IMG_2041.jpg`.
- Alt text in Arabic and English: "عطر عود رويال 100 مل، الزجاجة من الأمام".
- Serve responsive sizes with `srcset` and `loading="lazy"` except the first image.

## Pitfalls
- Phone photos in Display P3 look dull on the web. Convert to sRGB as in the script.
- Over-retouching colour. Returns rise when the product looks different in hand.
- Using supplier photos that other sellers also use. Unique photos win trust and marketplace buy boxes.

## Done when
- [ ] Every product has at least 5 images to the master spec.
- [ ] Web images under 200 KB with WebP or AVIF.
- [ ] Marketplace exports meet each channel's current rules.
- [ ] Alt text and descriptive file names in place.
