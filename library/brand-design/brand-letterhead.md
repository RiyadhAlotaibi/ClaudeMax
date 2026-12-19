---
id: brand-letterhead
title: Letterhead
category: brand-design
tags: [letterhead, a4, stationery, word, legal-details]
summary: Create an A4 bilingual letterhead with header, legal footer and editable Word and PDF versions that print correctly.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Letterhead

**Use when:** a company needs official stationery for letters, quotes and certificates, printed or as a digital template.

## Layout (A4, 210 x 297 mm)
- Margins: 20 mm sides, 25 mm top below the header, 20 mm above the footer.
- Header band: up to 40 mm tall; logo at the start side (right for Arabic-first, left for Latin-first).
- Footer: legal details in 7 to 8 pt: company name, Commercial Registration (CR) number, VAT number, address, phone, website.
- Saudi VAT numbers are 15 digits, starting and ending with 3; show as `VAT: 3XXXXXXXXXXXXX3`.

## Quick start
```css
@page { size: A4; margin: 45mm 20mm 30mm; }
.header { position: fixed; top: -35mm; inset-inline: 0; height: 30mm;
  display: flex; justify-content: space-between; align-items: center; }
.footer { position: fixed; bottom: -22mm; inset-inline: 0; font-size: 7.5pt; color: #6B6660;
  border-top: .5pt solid #D4AF37; padding-top: 3mm; }
body { font: 11pt/1.7 "IBM Plex Sans Arabic", "Inter", sans-serif; }
```

## Core moves
- Make three deliverables: print PDF (CMYK, bleed if color reaches the edge), Word `.docx` template with header and footer set in Header/Footer view, and an HTML/CSS version for generated letters.
- Bilingual: Arabic block on the right, English on the left in the header; one language per footer line.
- Keep decoration to the margins; the writing area must stay white.
- Use a thin accent rule (0.5 pt) in the brand color, not heavy blocks that waste toner.
- Continuation pages: logo only, smaller header.
- Embed fonts in the Word template (File, Options, Save, Embed fonts) or the layout breaks on other PCs.

## Pitfalls
- Header images placed in the body of the Word file. Fix: put them in the header layer so text flows under.
- Footer text overlapping the letter body. Fix: bottom margin includes footer height.
- Full-bleed colors on office printers that cannot print to the edge. Fix: keep 5 mm unprinted for office use versions.

## Done when
- [ ] PDF, DOCX and HTML versions exist and print on A4 without clipping.
- [ ] Footer has CR, VAT, address and contact details.
- [ ] Fonts are embedded or available, and Arabic text flows right-to-left.
