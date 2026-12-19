---
id: brand-ai-image-prompts
title: AI image prompting for brand images
category: brand-design
tags: [ai-image, prompts, midjourney, firefly, product, style-reference]
summary: Write structured prompts that keep AI-generated brand images on palette and on style, and finish them properly in design.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# AI image prompting for brand images

**Use when:** generating backgrounds, product scenes, mood images or illustrations for a brand with an image model (Midjourney, Adobe Firefly, Canva, ElevenLabs creative, others connected).

## Quick start: prompt template
```
[subject] + [setting] + [composition and camera] + [lighting] + [palette with hex] + [style] + [aspect ratio] + [exclusions]
```
Example:
```
Luxury oud perfume bottle on black marble, soft reflections, centered composition,
85mm lens, shallow depth of field, warm rim light from the right,
palette noir #0B0B0C and royal gold #D4AF37, editorial product photography,
4:5, no text, no logos, no people
```
Midjourney flags: `--ar 4:5 --style raw --sref <image-url> --s 100`. Firefly: set content type Photo and use a style reference image.

## Core moves
- Lock a reusable style block per brand (lighting + palette + style words) and paste it unchanged every time.
- Use a style reference image of approved work for consistency across a campaign.
- Generate at the final aspect ratio; cropping later loses composition.
- Never ask the model for Arabic text or logos; they come out wrong. Add text and logo afterwards in the design file.
- For products, shoot the real product and generate only the scene, then composite (see brand-background-removal).
- Generate 8 to 16 options, shortlist 3, refine with variations, then retouch.
- Prefer commercially safe models (for example Adobe Firefly) for paid ads, and keep the prompt and date for records.

## Pitfalls
- Prompting real people, celebrities or other brands' logos. Do not; it creates legal and ethical problems.
- Images with extra fingers or melted details shipped to clients. Fix: inspect at 100 percent and fix or regenerate.
- Off-brand colors. Fix: include hex codes and color names, then color-grade to the palette after.
- Culturally inappropriate scenes for a Saudi audience. Fix: specify modest clothing and local settings, and review before publishing.

## Done when
- [ ] Prompt follows the template with palette hex and exclusions.
- [ ] Images match the approved style reference.
- [ ] Text and logos were added in design, not generated.
- [ ] Final picks are checked at 100 percent zoom.
