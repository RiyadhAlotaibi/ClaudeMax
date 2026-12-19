---
id: brand-luxury-look
title: Luxury brand look
category: brand-design
tags: [luxury, noir, royal-gold, serif, perfume, premium]
summary: Create a premium look with noir and royal gold, high-contrast serifs, generous space, fine lines and slow elegant motion.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Luxury brand look

**Use when:** the brand sells perfume, oud, jewellery, abayas, watches, premium sweets or real estate and must feel expensive.

## Quick start
```css
[data-theme="noir"] { --cm-bg:#0B0B0C; --cm-surface:#161618; --cm-ink:#F5F3EE; --cm-muted:#A3A29D;
  --cm-accent:#D4AF37; --cm-line:#D4AF3733; }
.lux h1 { font: 400 clamp(48px, 7vw, 112px)/1 "Instrument Serif", serif; letter-spacing: -0.01em; }
.lux h1 em { font-style: italic; color: var(--cm-accent); }
.lux .eyebrow { font: 500 12px/1 "Inter", sans-serif; letter-spacing: .3em; text-transform: uppercase; }
.lux hr { border: 0; border-top: 1px solid var(--cm-line); }
.lux * { transition-duration: 700ms; transition-timing-function: cubic-bezier(.2,.7,.2,1); }
```

## Core moves
- Palette: 2 to 3 colors only. Noir #0B0B0C + royal gold #D4AF37 + ivory #F5F3EE, or ivory base with grape #3B1F4A.
- Space: at least 40 percent empty area; fewer, larger elements.
- Type: high-contrast serif headlines (Instrument Serif, Playfair Display, Bodoni Moda), small spaced caps for labels; Arabic: Amiri, El Messiri or Aref Ruqaa for headlines, IBM Plex Sans Arabic light for body.
- Lines, not boxes: 0.5 to 1 px gold hairlines, thin frames, centered compositions.
- Photography: dark seamless backgrounds, single key light, macro texture shots, no clutter.
- Motion: slow fades and reveals 600 to 900 ms, no bounces.
- Gold effect: gradient with a highlight band (see brand-gradients-waves) in digital, foil or metallic ink in print.

## Pitfalls
- Too much gold everywhere looks cheap. Fix: gold for accents and the logo only, under 10 percent of the area.
- Discount badges and red price tags. Fix: present offers as "exclusive" or "limited edition" in brand colors.
- Thin serif text below 14 px on dark backgrounds. Fix: body in a sans at 16 px+, serifs for large sizes.

## Done when
- [ ] Palette limited to 3 colors with gold under 10 percent.
- [ ] Headlines in a high-contrast serif, labels in spaced caps.
- [ ] Generous white space and slow, calm motion.
