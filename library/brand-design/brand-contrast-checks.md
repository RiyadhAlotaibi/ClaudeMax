---
id: brand-contrast-checks
title: Color contrast checks
category: brand-design
tags: [contrast, wcag, accessibility, apca, color]
summary: Measure text and UI contrast against WCAG 2.2 thresholds with a script, and fix failing brand colors without losing the look.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Color contrast checks

**Use when:** choosing text, button or icon colors, or reviewing any design that puts text on brand colors, photos or gradients.

## Thresholds (WCAG 2.2)
- Body text: 4.5:1 (AA), 7:1 (AAA).
- Large text (24 px regular or 18.66 px bold and up): 3:1.
- UI components, icons and focus rings: 3:1 against adjacent colors.
- Logos and pure decoration have no requirement.

## Quick start
```python
def lum(h):
    r, g, b = (int(h.lstrip("#")[i:i+2], 16) / 255 for i in (0, 2, 4))
    f = lambda c: c / 12.92 if c <= 0.03928 else ((c + 0.055) / 1.055) ** 2.4
    return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b)

def ratio(a, b):
    hi, lo = sorted((lum(a), lum(b)), reverse=True)
    return round((hi + 0.05) / (lo + 0.05), 2)

print(ratio("#C9A227", "#FFFFFF"))  # 2.42 fail
print(ratio("#7A5F0E", "#FFFFFF"))  # 6.05 pass
print(ratio("#C8F58A", "#0F1311"))  # 15.05 pass
```

## Core moves
- Keep the brand tone for fills and decoration; create a darker text-safe tone for text (gold #C9A227 to #7A5F0E).
- Buttons: test label vs fill AND fill vs page background (3:1 for the button edge).
- Text on photos: add a gradient scrim `linear-gradient(transparent, #0008)` and test against the lightest pixel under the text.
- Placeholder and disabled text still need 4.5:1 if users must read it.
- Check in DevTools: inspect text, the color picker shows the ratio and AA/AAA marks.
- APCA (WCAG 3 draft) helps for dark themes: aim Lc 75+ for body text, Lc 60+ for large text.

## Pitfalls
- Light mint or rose text on white (2.0 to 2.5:1). Fix: use #1F7A5A or #A63D63.
- Lime on teal (#C8F58A on #22C9A0 is 1.7:1). Fix: put lime on #0F1311 instead.
- Checking only the default state. Fix: test hover, focus, visited and disabled.

## Done when
- [ ] Every text and background pair is listed with its ratio.
- [ ] All body text is at least 4.5:1 and UI edges at least 3:1.
- [ ] Brand guide marks each color as text-safe or decoration-only.
