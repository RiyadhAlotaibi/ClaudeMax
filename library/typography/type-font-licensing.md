---
id: type-font-licensing
title: Font licensing (OFL vs commercial)
category: typography
tags: [license, ofl, apache, commercial-fonts, webfont, embedding, logo]
summary: Check whether a font can be used for web, apps, logos, print and video, and read OFL, Apache and commercial licenses correctly.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Font licensing (OFL vs commercial)

**Use when:** choosing fonts for a client, a logo, an app bundle, a website or a video, or before uploading fonts to Canva, Figma or a server.

## License types
| License | Commercial use | Embed in web/app/PDF | Modify | Sell the font itself |
| --- | --- | --- | --- | --- |
| SIL Open Font License (OFL) | yes | yes | yes (rename if Reserved Font Name) | no, only bundled |
| Apache 2.0 | yes | yes | yes | yes, with notices |
| Ubuntu Font License | yes | yes | yes (rename) | no, only bundled |
| Commercial desktop | per license | usually no web/app embedding | no | no |
| Commercial webfont / app | by pageviews or installs | as licensed | no | no |
| "Free for personal use" | no | no | no | no |

All Google Fonts are open source (mostly OFL), including IBM Plex Sans Arabic, Amiri, Tajawal, Cairo, Almarai, Reem Kufi, Inter and Instrument Serif.

## Quick start
```bash
# Read the license and naming info inside a font (ask first: pip install fonttools)
python -c "from fontTools.ttLib import TTFont; n=TTFont('font.ttf')['name']; print(n.getDebugName(13)); print(n.getDebugName(14))"
# name ID 13 = license description, 14 = license URL, 0 = copyright
```

## Core moves
- Keep a `fonts/LICENSES.md` listing each font, source URL, license and allowed uses; include the license file with distributions.
- Logos: OFL fonts are fine for logos (the logo is artwork, not the font). Commercial fonts usually allow logos under a desktop license; check the EULA.
- Apps and games bundling fonts need an app/embedding license for commercial fonts; OFL allows bundling.
- Modified OFL fonts must drop any Reserved Font Name from the family name.
- Uploading to Canva or Figma: allowed for OFL; for commercial fonts the license must permit it.
- Windows system fonts (Arial, Segoe UI, Calibri) may be used on that machine but not redistributed (see type-arial-arimo).

## Pitfalls
- Arabic "free fonts" from random sites that are pirated copies of commercial fonts. Fix: download from Google Fonts, SIL, GitHub repos of the designers, or the foundry.
- A webfont license sized for 10k pageviews on a site with 1M. Fix: track pageviews and upgrade.
- "Personal use" font in a client ad. Fix: buy the commercial license or replace it.

## Done when
- [ ] Every font in the project has a known source and license.
- [ ] Use (web, app, print, logo, video) is allowed by each license.
- [ ] License files ship with any distributed fonts.
