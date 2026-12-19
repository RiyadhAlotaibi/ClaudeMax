---
id: type-arabic-script-styles
title: Arabic script styles and when to use them
category: typography
tags: [arabic, naskh, ruqaa, kufi, thuluth, diwani, maghribi, nastaliq, calligraphy]
summary: Know the seven main Arabic script styles, what each signals, where it belongs and which free fonts or alternatives to use.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Arabic script styles and when to use them

**Use when:** choosing an Arabic typeface or calligraphic style for a logo, headline, document, video title or UI.

## The styles
| Style | Look | Best use | Free fonts or route |
| --- | --- | --- | --- |
| Naskh | clear, rounded, balanced | body text, books, documents, UI reading | Amiri, Noto Naskh Arabic, Scheherazade New, Markazi Text |
| Ruqaa | quick, compact, flat baseline, few flourishes | handwritten feel, headlines, cafes, casual brands | Aref Ruqaa (and Aref Ruqaa Ink) |
| Kufi | angular, geometric, horizontal | logos, UI headings, tech, architecture | Reem Kufi, Noto Kufi Arabic, Kufam, Qahiri |
| Thuluth | tall, curved, monumental, layered | titles, mosque-style inscriptions, prestige | rarely free and good; commission a calligrapher or license |
| Diwani | flowing, slanted, tightly interlaced | invitations, royal or ornate branding | rarely free with clear license; commission or license |
| Maghribi | round open bowls, sweeping tails; fa has one dot below, qaf one dot above | North African identity, heritage projects | no mainstream Google Fonts option; commission or license. Closest free West African cousin: Alkalami (Kano style) |
| Nastaliq | sloped hanging baseline, elegant | Persian and Urdu text, poetry | Noto Nastaliq Urdu, Gulzar |

## Quick start
```css
:root{
  --ar-body:"IBM Plex Sans Arabic","Noto Naskh Arabic",sans-serif;   /* reading */
  --ar-book:"Amiri",serif;                                           /* long text, formal */
  --ar-head:"Reem Kufi",sans-serif;                                  /* modern headings */
  --ar-hand:"Aref Ruqaa",serif;                                      /* warm, handwritten */
}
```

## Core moves
- Body text is Naskh or a modern sans (IBM Plex Sans Arabic, Tajawal); decorative styles are for 2 to 8 words.
- Thuluth and Diwani are compositions, not just fonts; real pieces are drawn by calligraphers and delivered as vector art.
- Kufi is the easiest style for grids, square logos and pixel-style marks.
- Nastaliq needs much more line height (2.0 to 2.4) and is for Persian and Urdu, not standard Arabic UI.
- Match style to audience: Saudi corporate leans Kufi and modern sans; heritage and religious contexts lean Naskh and Thuluth.

## Pitfalls
- Using Diwani or Thuluth for paragraphs. Fix: limit to titles.
- Downloading "free" Diwani or Thuluth fonts from random sites with no license. Fix: see type-font-licensing.
- Calling any decorative font "Maghribi". Fix: check the defining letter forms (fa and qaf dots, round tails).

## Done when
- [ ] Style chosen for its role (reading, heading, logo) and audience.
- [ ] Decorative styles limited to short text.
- [ ] Each font has a verified license.
