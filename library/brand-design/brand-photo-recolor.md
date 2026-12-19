---
id: brand-photo-recolor
title: Photo retouch and recolor without changing features
category: brand-design
tags: [recolor, retouch, pil, numpy, hsv, product-photo]
summary: Recolor products or backgrounds to brand hues with PIL and numpy while keeping texture, shading and faces untouched.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Photo retouch and recolor without changing features

**Use when:** you need a product photo in another color (abaya in emerald, box in rose), or a background matched to the brand, without redrawing or altering faces and details.

## Quick start: hue shift on a masked range
```python
import numpy as np
from PIL import Image, ImageFilter

img = Image.open("product.jpg").convert("RGB")
hsv = np.array(img.convert("HSV")).astype(np.int16)      # PIL hue is 0..255
h, s, v = hsv[..., 0], hsv[..., 1], hsv[..., 2]

deg = lambda d: int(d * 255 / 360)
mask = (h >= deg(190)) & (h <= deg(250)) & (s > 50)       # blues only
m = Image.fromarray((mask * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(2))

target = deg(160)                                         # emerald hue
h2 = h.copy(); h2[mask] = target
out = Image.fromarray(np.stack([h2, s, v], -1).astype(np.uint8), "HSV").convert("RGB")
Image.composite(out, img, m).save("product-emerald.jpg", quality=95)
```
V (brightness) is never touched, so folds, texture and shading stay real.

## Core moves
- Recolor only the hue channel; adjust saturation gently (multiply 0.8 to 1.2) to match the target swatch.
- Build the mask from hue + saturation thresholds, then feather 1 to 3 px to avoid hard edges.
- Protect skin and faces: exclude skin hues (about 0 to 50 degrees with medium saturation) or paint a protect mask.
- For exact brand match, sample the result's mid-tone and nudge hue until it is close to the target hex (for example #0F7B5F).
- Retouch basics: crop, straighten, white balance with a grey pick, remove dust with a clone or `cv2.inpaint` on small spots only.
- Save a side-by-side before and after for approval.

## Pitfalls
- Changing face shape, skin tone or body features. Never do it; recolor clothing, products and backgrounds only.
- Recoloring near-white or near-black areas (low saturation) produces noise. Fix: saturation threshold `s > 40`.
- Hue wrap-around for reds (near 0 and 255). Fix: use `(h < deg(15)) | (h > deg(345))`.
- JPEG artifacts amplified. Fix: work from the highest quality original, save at 92 to 95.

## Done when
- [ ] Only the intended object changed color; edges are clean at 200 percent zoom.
- [ ] Texture and shading match the original.
- [ ] Faces and skin are untouched, verified side by side.
