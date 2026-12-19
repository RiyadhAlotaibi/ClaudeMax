---
id: brand-instagram-carousel
title: Instagram carousel design
category: brand-design
tags: [instagram, carousel, slides, panorama, pil]
summary: Design swipeable Instagram carousels with a strong hook, one idea per slide and seamless panoramas sliced with PIL.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Instagram carousel design

**Use when:** teaching, listing tips, showing a product range or telling a story across several swipeable slides.

## Quick start
- Size: 1080 x 1350 (4:5) per slide. Instagram allows up to 20 slides; 6 to 10 is the sweet spot.
- Structure: 1 hook, 2 context, 3 to N-1 one point each, N call to action (save, share, follow, visit link).
- Arabic carousels: content still swipes left-to-right in the app, so the "next" arrow points left visually only if you design it so; keep a clear "اسحب" cue on slide 1.

```python
# Slice one wide panorama into seamless slides
from PIL import Image
pano = Image.open("panorama.png")         # 1080*N x 1350
n = pano.width // 1080
for i in range(n):
    pano.crop((i*1080, 0, (i+1)*1080, 1350)).save(f"slide-{i+1:02}.png")
```

## Core moves
- Slide 1 hook: a number or a promise in under 8 words ("7 ألوان تخلي متجرك فخم").
- Same grid on every slide: margins 96 px, title at the same y position, page counter `3/8` in a corner.
- Use a continuous element (line, gradient, shape) that crosses slide edges to invite the swipe.
- For panoramas, design one canvas of 1080 x N wide; keep faces and text away from the 1080 px cut lines by 60 px.
- Last slide: one CTA only, with the handle and logo.
- Export all slides with identical size and color profile (sRGB).

## Pitfalls
- Dense paragraphs on slides. Fix: max about 30 words per slide, rest in the caption.
- First slide that looks like the last post. Fix: give the hook slide a bolder background or a big number.
- Panorama text cut on the seam. Fix: guide lines at every 1080 px while designing.

## Done when
- [ ] Hook slide tested as a thumbnail at 300 px.
- [ ] Every slide 1080 x 1350, consistent margins and counter.
- [ ] Last slide has one clear CTA.
