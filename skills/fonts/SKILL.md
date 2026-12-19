---
name: fonts
description: ClaudeMax font pack - 49 free fonts (34 Arabic including Ruqaa, Maghribi style, Naskh, Kufi, Nastaliq, Diwani-like display and modern Arabic sans; 15 Latin including Claude-like and RiyadhShop fonts and an Arial twin), ready CSS for the web and one-command install on Windows, macOS and Linux. Use when choosing, pairing, embedding or installing fonts, خطوط, رقعة, مغربي, or Arabic typography.
---

<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Fonts

Data: `skills/fonts/fonts.json`. Script: `skills/fonts/scripts/fonts.mjs` (plugin root is two folders above this skill's base directory). All fonts are free under the SIL Open Font License or Apache and come from Google Fonts.

```bash
node fonts.mjs list arabic                # or latin, or nothing for all
node fonts.mjs css riyadhshop             # <link> tags and :root variables for a preset
node fonts.mjs css aref-ruqaa inter       # any ids
node fonts.mjs download luxury-ar         # TTF files to ~/.claude/claudemax/fonts
node fonts.mjs install riyadhshop tech    # install for the current user (ask first)
node fonts.mjs installed                  # what is installed
```

## Presets

| Preset | Fonts | Use for |
| --- | --- | --- |
| `riyadhshop` | Inter, Instrument Serif, IBM Plex Sans Arabic | The RiyadhShop look, stores, landing pages |
| `claude` | Source Serif 4, Inter, IBM Plex Sans Arabic | A Claude-like reading feel |
| `arial` | Arimo | Arial metrics without the license |
| `luxury-ar` | Aref Ruqaa, Amiri, Cormorant Garamond | Invitations, perfume, gold brands |
| `tech` | Space Grotesk, JetBrains Mono, Readex Pro | SaaS, dashboards, developer tools |
| `brand` | Instrument Serif, Inter, Reem Kufi | Identities, posters |

## Arabic styles

- Ruqaa: Aref Ruqaa, Aref Ruqaa Ink (color layers).
- Maghribi feel: Alkalami (inspired by West African and Maghribi hands; it is not a strict Maghribi script, say so).
- Naskh for reading: Amiri, Scheherazade New, Noto Naskh Arabic, Lateef, Harmattan.
- Kufi: Reem Kufi, Kufam, Noto Kufi Arabic, Qahiri (classic geometric).
- Nastaliq for Urdu and Persian: Noto Nastaliq Urdu, Gulzar.
- Modern sans: IBM Plex Sans Arabic (the general default), Tajawal, Cairo, Almarai, Readex Pro, Alexandria, Changa, Mada, Zain.
- Display and fun: El Messiri, Lalezar, Marhey, Rakkas, Mirza, Katibeh, Jomhuria, Blaka, Vibes, Lemonada, Reem Kufi Fun.

## Honest notes

- Claude's own font and Arial are commercial and cannot be bundled. Source Serif 4 or Newsreader with Inter give a Claude-like feel; Arimo matches Arial's metrics (use weight 700 for Arial Bold).
- Pair one Arabic with one Latin family, two at most per page plus a mono for code.
- Arabic never in italic or with letter spacing; raise Arabic size about 10 percent over Latin at the same role; line height 1.7 to 1.9 for Arabic body text.
- Load only the weights you use; add `display=swap`; preload the hero font.
