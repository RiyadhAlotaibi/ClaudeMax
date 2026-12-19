---
id: brand-print-bleed-cmyk
title: Print bleed, CMYK and prepress
category: brand-design
tags: [print, cmyk, bleed, pdf-x, fogra, rich-black, foil]
summary: Prepare print files with bleed, safe margins, the right CMYK profile, rich black rules, ink limits and special finishes.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Print bleed, CMYK and prepress

**Use when:** any design is going to a print shop: cards, flyers, posters, packaging, stationery.

## Numbers to remember
- Bleed: 3 mm each side (Saudi, Gulf and European printers); 0.125 in (3.175 mm) in the US.
- Safe margin: text 3 to 5 mm inside trim.
- Image resolution: 300 dpi at final size (150 dpi for large posters).
- Profiles: Coated FOGRA39 or PSO Coated v3 (FOGRA51) in Europe and the Gulf, GRACoL 2013 in the US. Ask the printer.
- Total ink limit: about 300 percent coated, 260 percent uncoated.
- Rich black for big areas: C60 M40 Y40 K100. Small text and thin lines: 100 K only.

## Quick start
```bash
# Convert an RGB PDF to CMYK with Ghostscript (creates a new file)
gs -o out-cmyk.pdf -sDEVICE=pdfwrite -sColorConversionStrategy=CMYK \
   -dProcessColorModel=/DeviceCMYK -dPDFSETTINGS=/prepress in-rgb.pdf
```
A design app export to PDF/X-4 with the printer's profile is better when available (Affinity, InDesign, Illustrator, Scribus).

## Core moves
- Set the document size to trim + bleed or use the app's bleed setting; extend backgrounds to the bleed edge.
- Convert brand colors to CMYK once and record them in the brand guide; for example royal gold #D4AF37 is roughly C15 M25 Y85 K5 but looks flat. Real gold needs metallic Pantone 871 C or foil.
- Foil, spot UV, emboss and white ink: separate vector layers at 100 percent of a named spot color (`Foil`, `SpotUV`), set to overprint.
- Outline fonts or embed them all; check with Acrobat Preflight or `pdffonts file.pdf`.
- Order a hard proof for color-critical jobs; screens cannot show CMYK accurately.
- Neon lime #C8F58A and bright mint are out of CMYK gamut; expect duller prints or use Pantone 802 C (fluorescent) style spot inks.

## Pitfalls
- Background ending at the trim, leaving white slivers. Fix: 3 mm bleed on every edge.
- Rich black on 6 pt text causing blurry edges. Fix: 100 K for small text.
- RGB images converted by the printer with a different profile. Fix: convert yourself and proof.
- Transparency issues on old RIPs. Fix: export PDF/X-1a (flattened) when the printer asks.

## Done when
- [ ] Bleed, trim and safe margins are correct and visible in the PDF.
- [ ] All colors are CMYK or named spot colors, within ink limits.
- [ ] Fonts embedded or outlined, images 300 dpi.
- [ ] Printer confirmed profile and PDF standard.
