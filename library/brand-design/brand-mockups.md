---
id: brand-mockups
title: Mockups
category: brand-design
tags: [mockup, perspective, pil, numpy, presentation]
summary: Place designs onto mockup photos with PIL perspective transforms and multiply shading, or use smart-object templates.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Mockups

**Use when:** presenting a logo, label, screen or print design in a realistic context (phone, box, sign, mug, business card).

## Quick start (Python, PIL + numpy)
```python
import numpy as np
from PIL import Image, ImageChops

def coeffs(dst, src):
    # dst: 4 corners on the photo, src: 4 corners of the design (TL, TR, BR, BL)
    A, b = [], []
    for (x, y), (u, v) in zip(dst, src):
        A += [[x, y, 1, 0, 0, 0, -u*x, -u*y], [0, 0, 0, x, y, 1, -v*x, -v*y]]
        b += [u, v]
    return np.linalg.solve(np.array(A, float), np.array(b, float)).tolist()

photo = Image.open("mockup.jpg").convert("RGB")
art = Image.open("design.png").convert("RGBA")
W, H = art.size
dst = [(412, 230), (980, 262), (955, 820), (398, 790)]          # measured on the photo
warped = art.transform(photo.size, Image.PERSPECTIVE,
                       coeffs(dst, [(0, 0), (W, 0), (W, H), (0, H)]), Image.BICUBIC)
shade = photo.convert("L").convert("RGB")                        # keeps folds and light
lit = ImageChops.multiply(warped.convert("RGB"), shade)
photo.paste(Image.blend(warped.convert("RGB"), lit, 0.6), mask=warped.split()[3])
photo.save("mockup-out.jpg", quality=92)
```

## Core moves
- Measure the 4 corners in any image viewer that shows pixel coordinates; order is top-left, top-right, bottom-right, bottom-left.
- Multiply the design with the photo's luminance so shadows and texture show through; blend 40 to 70 percent.
- Use high-resolution mockup photos (at least 3000 px wide) with a license allowing commercial use (Unsplash, Pexels, or your own shots).
- For PSD smart objects: replace contents, keep the design at the smart object's exact pixel size.
- Present 3 to 5 mockups: one hero, one close-up, one in use.
- Keep the real design visible; avoid heavy reflections that change colors.

## Pitfalls
- Design pasted flat on a curved object. Fix: use a curved mockup template or mesh warp, not a 4-point transform.
- Mockup brightening the brand colors. Fix: compare sampled colors with the brand hex; adjust blend.
- Watermarked or unlicensed mockups in client deliverables. Fix: check license before use.

## Done when
- [ ] Perspective matches the object edges with no gaps.
- [ ] Shadows and texture visible through the design.
- [ ] Mockup sources are licensed for the use.
