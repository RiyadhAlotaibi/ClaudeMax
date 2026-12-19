---
id: brand-background-removal
title: Background removal
category: brand-design
tags: [background-removal, rembg, alpha, cutout, product]
summary: Cut out products and people with rembg or connected design tools, then clean edges and place them on brand backgrounds.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Background removal

**Use when:** you need transparent PNG cutouts for product listings, ads, thumbnails or mockups.

## Quick start
```bash
# Local, free, offline after first model download (ask first: installs rembg and downloads a model)
pip install "rembg[cpu,cli]"
rembg i product.jpg product.png                          # default u2net
rembg i -m birefnet-general product.jpg product.png      # sharper edges, slower
rembg p ./in ./out                                       # whole folder
```
```python
from rembg import remove, new_session
from PIL import Image
s = new_session("isnet-general-use")
remove(Image.open("in.jpg"), session=s, alpha_matting=True).save("out.png")
```
If an Adobe or Canva connector is connected, their remove-background tools work too.

## Core moves
- Models: `u2net` general and fast, `isnet-general-use` cleaner, `birefnet-general` best edges for hair and fur, `u2net_human_seg` people.
- Use alpha matting (`-a` on the CLI) for hair, fur and soft edges.
- Clean halos: shrink the alpha by 1 px and feather 0.5 px, or decontaminate color by placing on the target background color before export.
- Add a soft contact shadow under products: an ellipse at 20 to 30 percent opacity, blurred 20 px.
- Marketplace listings often want pure white #FFFFFF backgrounds; composite onto white after cutting.
- Save as PNG (or WebP with alpha) for the web; keep the original photo.

## Pitfalls
- Glass, transparent bottles and smoke come out hollow. Fix: manual mask or keep a light background.
- Product parts with the same color as the background get removed. Fix: shoot on a contrasting backdrop.
- Low-res inputs give jagged edges. Fix: upscale first (see brand-image-upscaling), then cut.

## Done when
- [ ] Edges are clean at 200 percent zoom with no colored halo.
- [ ] Output has a real alpha channel.
- [ ] Final composites have consistent shadow and lighting.
