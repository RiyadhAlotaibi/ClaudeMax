---
id: brand-canva-workflow
title: Canva workflow
category: brand-design
tags: [canva, brand-kit, templates, resize, export, connector]
summary: Set up a Canva brand kit and template system, resize designs across formats and export print and web files correctly.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Canva workflow

**Use when:** the client or team edits designs in Canva, or you want fast template-based production with non-designers.

## Quick start
1. Brand Kit: add logos (SVG and PNG), colors as hex (for example #0B0B0C, #D4AF37, #F5F3EE), and fonts (upload OTF/TTF/WOFF on Pro plans, only fonts you are licensed to upload).
2. Set heading, subheading and body text styles in the Brand Kit so new text uses brand fonts.
3. Build master templates per format (1080 x 1350 post, 1080 x 1920 story, A4 flyer) and lock brand elements.
4. Share templates as "Use as template" links so the original stays safe.

If the Canva connector is connected in Claude, use its tools: `create-design`, `edit-design-v2`, `resize-design`, `export-design`, `list-brand-kits`.

## Core moves
- Lock logo, background and footer elements (lock icon) so editors only change text and photos.
- Arabic text: Canva supports RTL; pick Arabic-capable fonts (IBM Plex Sans Arabic, Tajawal, Cairo, Almarai are in the library).
- Resize (Magic Switch) creates new formats from one design; always fix the layout after, it is a starting point.
- Export settings: PNG for graphics, JPG 80 to 90 for photos, MP4 for video, SVG for vector elements (Pro).
- Print: Download, PDF Print, tick "Crop marks and bleed", choose CMYK color profile (Pro) when the printer asks for CMYK.
- Folder structure: `Brand / Templates`, `Campaigns / 2026-12 Offer`, `Archive`.

## Pitfalls
- Editors overriding brand colors with near matches. Fix: brand colors only in the Brand Kit, remove default palettes from templates.
- Low-resolution photos stretched on A3. Fix: check image size before print export.
- Fonts uploaded without a license for Canva use. Fix: use OFL fonts or confirm the license.

## Done when
- [ ] Brand Kit has logos, colors and text styles.
- [ ] Locked templates exist for each core format.
- [ ] Print exports include bleed and crop marks.
