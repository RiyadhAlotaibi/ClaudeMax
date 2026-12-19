---
id: brand-figma-workflow
title: Figma workflow
category: brand-design
tags: [figma, variables, components, auto-layout, export, dev-mode]
summary: Organise brand and UI work in Figma with variables, components, auto layout, RTL text and clean exports for developers.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Figma workflow

**Use when:** designing brand assets, websites or apps in Figma, or handing designs to developers.

## Quick start
1. File structure: pages `Cover`, `Foundations`, `Components`, `Screens`, `Marketing`, `Archive`.
2. Variables: a `color` collection with modes for each theme (shop, night, royal-gold), plus `space` (4, 8, 12, 16, 24, 32, 48, 64) and `radius` (14, 20, 28, 999).
3. Text styles: Display, H1, H2, Body, Caption for Latin (Inter, Instrument Serif) and Arabic (IBM Plex Sans Arabic).
4. Components with variants (size, state, icon) built on auto layout.

## Core moves
- Name variables like the code tokens (`cm/bg`, `cm/accent`) so handoff maps 1:1 to `--cm-bg`, `--cm-accent`.
- Auto layout everywhere: padding and gap from the `space` variables; resizing "hug" for buttons, "fill" for cards.
- RTL: Figma supports Arabic text shaping and RTL paragraphs; set text alignment right and mirror frames by reversing auto layout direction for Arabic screens.
- Export settings on the frame: SVG for icons and logos (outline text), PNG 2x for raster, PDF for print proofs.
- Use Dev Mode for specs; mark frames "Ready for dev".
- Version history: name versions at each milestone ("v1 approved by client").
- If the Figma connector or skills are available in Claude, use them to read frames and generate code.

## Pitfalls
- Detached instances everywhere. Fix: change the main component or add a variant.
- Hard-coded hex values on layers. Fix: apply variables, then search for unlinked colors with a lint plugin.
- Exported SVG containing live text. Fix: outline text before export or tick "Outline text" in export settings.

## Done when
- [ ] Variables with theme modes and text styles exist.
- [ ] Components use auto layout and variants.
- [ ] Export settings are set on all deliverable frames.
