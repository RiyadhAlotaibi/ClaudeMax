---
id: ai-image-prompting
title: Image generation prompting
category: ai-agents
tags: [image-generation, prompts, product-photos, ads, style]
summary: Write image-generation prompts that give consistent product shots, ad visuals and brand-style scenes, and iterate with control.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Image generation prompting

**Use when:** you need ad visuals, mood boards, product scenes or social backgrounds from an image model.

## Quick start
Prompt skeleton (subject, setting, light, camera, style, palette, constraints):
```text
A matte black oud perfume bottle with a gold cap on a sandstone ledge,
Diriyah mud-brick wall behind, late golden-hour side light, soft long shadow,
85mm lens, shallow depth of field, editorial product photography,
palette: royal gold #C9A227, deep emerald #0F5132, warm sand,
empty space on the left third for Arabic headline, no text, no logos
```

## Core moves
- One subject, one scene. List the important things first; models weight early words more.
- Name light and lens: "golden hour", "softbox from left", "35mm", "macro". It controls mood more than adjectives.
- Reserve space for copy ("empty left third") instead of asking the model to render Arabic text; add text in design tools.
- Keep a style block you paste every time (palette hex codes, materials, mood) for brand consistency.
- Fix a seed when the tool allows; change one variable per iteration.
- Generate 4, pick 1, then edit (inpaint, expand) instead of re-rolling from scratch.
- Upscale and check edges, hands and product shape before using in an ad.

## Pitfalls
- Asking for exact Arabic typography in the image. It usually breaks letter joining. Typeset it yourself.
- Real people's faces or trademarked logos. Avoid, it is a rights problem.
- Prompt soup of 40 adjectives. The model averages them into blandness.
- Using generated "product photos" that do not match the real product. Customers notice; it is misleading.

## Done when
- [ ] Brand style block saved and reused.
- [ ] Final image matches the real product shape and color.
- [ ] Text space works at 1080x1350 and 1080x1920 crops.
- [ ] Usage rights of the model output are checked.
