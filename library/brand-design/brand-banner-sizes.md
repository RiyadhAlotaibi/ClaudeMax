---
id: brand-banner-sizes
title: Banner and image sizes cheat sheet
category: brand-design
tags: [sizes, banners, social, display-ads, favicon, og-image]
summary: Pixel sizes for social posts, covers, display ads, Open Graph, favicons and app icons in one cheat sheet.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Banner and image sizes cheat sheet

**Use when:** you need the right pixel size for a platform before starting a design. Platforms change specs; recheck for paid campaigns.

## Social
| Placement | Size (px) |
| --- | --- |
| Instagram feed portrait / square / grid 3:4 | 1080 x 1350 / 1080 x 1080 / 1080 x 1440 |
| Instagram, Snapchat, TikTok, WhatsApp vertical | 1080 x 1920 |
| Profile picture (shown as circle) | 320 x 320 min, design for 110 px |
| X post image / header | 1600 x 900 / 1500 x 500 |
| LinkedIn post / company cover | 1200 x 627 / 1128 x 191 |
| LinkedIn personal banner | 1584 x 396 |
| Facebook page cover | 820 x 312 display, upload 1640 x 624 |
| YouTube thumbnail | 1280 x 720 |
| YouTube channel banner | 2560 x 1440, safe area 1546 x 423 center |

## Web
| Use | Size (px) |
| --- | --- |
| Open Graph share image | 1200 x 630 |
| Hero banner desktop / mobile | 1920 x 800 / 1080 x 1350 |
| Favicon | 32 x 32 (+ SVG favicon) |
| Apple touch icon | 180 x 180 |
| PWA icons | 192 x 192 and 512 x 512 (maskable, 80 percent safe circle) |

## Google display ads (top performers)
300 x 250, 336 x 280, 728 x 90, 300 x 600, 320 x 50 (mobile), 970 x 250, 160 x 600.

## Quick start
```bash
# Make all icon sizes from one 1024 px master (ImageMagick 7)
for s in 32 180 192 512; do magick icon-1024.png -resize ${s}x${s} icon-$s.png; done
```

## Core moves
- Design at the listed size or exactly 2x; never upscale a small export.
- Keep important content in the center 80 percent; platforms crop differently on mobile and desktop.
- One master design per aspect ratio (1:1, 4:5, 9:16, 16:9, 1.91:1), then adapt.
- Name exports with size: `offer-1080x1350.png`.
- Export social and web images in sRGB; platforms recompress, so start from high quality (PNG or JPG 90).

## Pitfalls
- Text near the edge of covers that crop on mobile. Fix: keep it in the safe area.
- Open Graph image with tiny text. Fix: headline at least 64 px at 1200 width.
- Upscaled 800 px images posted as 1080. Fix: design at the target size from the start.

## Done when
- [ ] Every export matches its target size exactly.
- [ ] Critical content sits inside the platform safe area.
- [ ] Sizes were rechecked against the platform's current specs for paid campaigns.
