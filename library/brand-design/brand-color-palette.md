---
id: brand-color-palette
title: Color palette building (ClaudeMax palettes)
category: brand-design
tags: [color, palette, gold, rose, emerald, mint, grape, noir, hex]
summary: Exact hex values for the ten ClaudeMax palettes with light, base, deep and text-safe tones, plus rules to build new ones.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Color palette building

**Use when:** choosing brand colors, or applying one of the house themes (`data-theme` on `<html>`) to a design.

## House palettes
| Theme | Light | Base | Deep | Text-safe on white or bg |
| --- | --- | --- | --- | --- |
| gold | #F3E3A6 | #C9A227 | #9A7B16 | #7A5F0E (6.05:1 on white) |
| royal-gold | #F7E7A1 | #D4AF37 | #8C6B1F | #8C6B1F (4.96:1 on white) |
| rose | #FBE4EA | #E8A0B4 | #C2577A | #A63D63 (6.05:1 on white) |
| emerald | #2FBF8F | #0F7B5F | #064E3B | #0F7B5F (5.23:1 on white) |
| mint | #E9FBF3 | #A8E6CF | #3CB88A | #1F7A5A (5.26:1 on white) |
| grape (dark grape) | #9B6BB0 | #3B1F4A | #24112E | #F5F3EE on #3B1F4A (12.79:1) |
| soft-dark | #2A2E33 | #1E2124 | #15171A | #E8E6E1 on #1E2124 (12.97:1) |
| noir | #161618 | #0B0B0C | #000000 | #F5F3EE on #0B0B0C (17.74:1) |
| shop | #FAF7F2 | #A8763E | #8A5A2B | #8A5A2B (5.87:1 on white) |
| night | #161B18 | #0F1311 | #0A0D0B | #C8F58A (15.05:1), #22C9A0 (8.85:1) |

## Quick start
```css
[data-theme="royal-gold"]{--cm-bg:#0B0B0C;--cm-surface:#161618;--cm-ink:#F5F3EE;
  --cm-accent:#D4AF37;--cm-accent-2:#8C6B1F;
  --cm-grad:linear-gradient(135deg,#F7E7A1,#D4AF37 45%,#8C6B1F)}
```

## Core moves
- Build each color as a 5-step ramp: light, soft, base, deep, text-safe. Generate in OKLCH so steps feel even: `oklch(from #D4AF37 calc(l + .15) c h)`.
- 60-30-10: 60 percent neutral (bg), 30 percent surface or secondary, 10 percent accent.
- Gold and mint are light colors: never use the base tone for small text on white (gold #C9A227 is only 2.42:1).
- Pair warm with cool for depth: royal gold + noir, rose + grape, mint + emerald, lime + teal (night).
- Record every color as HEX, RGB, CMYK and nearest Pantone; gold in print is best as metallic Pantone 871 C or foil.
- Limit a single design to 1 accent family plus neutrals.

## Pitfalls
- Picking colors on a dim laptop screen. Fix: check values numerically and on a phone at full brightness.
- Pure black #000 text on pure white for long reading. Fix: use ink #1C1A17 or #0B0B0C.
- Using rose base #E8A0B4 for buttons with white text (2.08:1). Fix: use #A63D63 for filled buttons.

## Done when
- [ ] Each palette has light, base, deep and a text-safe tone with a measured ratio.
- [ ] CSS variables exist per theme.
- [ ] Print values (CMYK, Pantone) are recorded.
