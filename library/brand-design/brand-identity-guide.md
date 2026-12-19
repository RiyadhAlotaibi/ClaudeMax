---
id: brand-identity-guide
title: Brand identity guide
category: brand-design
tags: [brand-guide, guidelines, identity, tokens, pdf]
summary: Produce a complete brand guide as an HTML page and PDF covering logo, color, type, voice, imagery and ready design tokens.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Brand identity guide

**Use when:** a brand needs one source of truth that designers, developers and printers can follow without asking questions.

## Quick start
Build the guide as one HTML file using the house tokens, then print it to PDF.

```bash
# Render the guide to A4 PDF with headless Chrome (Windows path shown)
"C:/Program Files/Google/Chrome/Application/chrome.exe" --headless --disable-gpu \
  --no-pdf-header-footer --print-to-pdf=brand-guide.pdf brand-guide.html
```

## Sections, in order
1. Brand story: one paragraph, 3 personality words, what we are not.
2. Logo: versions, construction, clear space, minimum size, misuse (see brand-logo-grid-clearspace).
3. Color: primary, secondary, neutrals with HEX, RGB, CMYK and Pantone; ratio such as 60-30-10.
4. Typography: Arabic and Latin families, weights, scale, line heights.
5. Graphic elements: patterns, gradients, icon style, photo treatment.
6. Voice: 5 do and 5 do not sentences, in Arabic and English.
7. Applications: social post, story, business card, invoice, packaging.
8. Tokens: CSS variables and a JSON export for developers.

## Core moves
- Every color appears with a contrast note (see brand-contrast-checks).
- Ship tokens developers can paste:
```css
:root{--cm-bg:#FFFFFF;--cm-surface:#FAF7F2;--cm-ink:#1C1A17;--cm-muted:#6B6660;
--cm-accent:#A8763E;--cm-accent-2:#8A5A2B;--cm-radius:20px;--cm-ease:cubic-bezier(.2,.7,.2,1)}
```
- Show real applications, not only rules; people copy examples.
- Use `@page { size: A4; margin: 0 }` and `break-before: page` for one section per page.
- Keep the guide bilingual with `dir="rtl"` sections for Arabic.
- Version it: `brand-guide-v1.2-2026-12.pdf` and a changelog page.

## Pitfalls
- Guides that only show the logo. Fix: include at least 5 real applications.
- Colors listed without print values. Fix: add CMYK and nearest Pantone for each.
- Fonts named without license or download source. Fix: link source and license per font.

## Done when
- [ ] All 8 sections exist in HTML and PDF.
- [ ] Every color has HEX, RGB, CMYK and a contrast note.
- [ ] Token block is copy-paste ready.
- [ ] Logo pack and fonts list are linked from the guide.
