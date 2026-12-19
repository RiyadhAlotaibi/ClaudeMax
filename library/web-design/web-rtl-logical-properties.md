---
id: web-rtl-logical-properties
title: RTL and logical properties
category: web-design
tags: [rtl, arabic, logical-properties, bidi, i18n, dir]
summary: Make one stylesheet serve Arabic and English with dir, logical properties, mirrored icons, bidi-safe numbers and RTL testing.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# RTL and logical properties

**Use when:** a site must work in Arabic (or Persian, Urdu, Hebrew) as well as English. Write it once with logical properties and RTL is nearly free.

## Quick start
```html
<html lang="ar" dir="rtl" data-theme="shop">
<!-- English page: <html lang="en" dir="ltr"> -->
```

## Snippet
```css
/* physical -> logical cheat sheet */
.card { margin-inline-start: 16px;     /* not margin-left */
        padding-inline: 24px;           /* left + right */
        padding-block: 20px;            /* top + bottom */
        border-inline-start: 3px solid var(--cm-accent);
        text-align: start;              /* not left */
        inset-inline-end: 12px; }       /* not right */
.badge { position: absolute; inset-block-start: 12px; inset-inline-start: 12px; }
.rounded-start { border-start-start-radius: 20px; border-end-start-radius: 20px; }
/* mirror directional icons only (arrows, chevrons, back), never logos or checkmarks */
[dir="rtl"] .icon-dir { transform: scaleX(-1); }
/* transforms and gradients are physical: flip explicitly */
.slide-in { --dir: 1; transform: translateX(calc(100% * var(--dir))); }
[dir="rtl"] .slide-in { --dir: -1; }
.fade-edge { mask-image: linear-gradient(to right, transparent, #000 15%); }
[dir="rtl"] .fade-edge { mask-image: linear-gradient(to left, transparent, #000 15%); }
/* Arabic typography */
:lang(ar) { font-family: "IBM Plex Sans Arabic", "Inter", system-ui, sans-serif; letter-spacing: 0; line-height: 1.75; }
```
```html
<!-- mixed direction content -->
<p>رقم الطلب: <bdi>#RS-1042</bdi></p>
<p>السعر <span dir="ltr">578.00 SAR</span></p>
<input type="tel" dir="ltr" placeholder="05xxxxxxxx">
<input type="email" dir="ltr">
```

## Core moves
- Set `dir` on `<html>`, not with CSS `direction`, so the browser handles bidi and form controls.
- Flexbox and grid follow `dir` automatically; `flex-direction: row` already reverses in RTL.
- Wrap user-generated or mixed strings in `<bdi>` so punctuation does not jump.
- Phone, email, URL and code inputs are always `dir="ltr"`.
- JS: read direction with `getComputedStyle(el).direction`; `scrollLeft` is negative in RTL (modern spec), use `Math.abs`.
- Numbers: decide Latin (123) or Arabic-Indic (١٢٣) digits per brand; set via `Intl.NumberFormat('ar-SA-u-nu-latn')` for Latin digits.
- Test with real Arabic copy; it is often 20 to 30% longer or shorter than English.

## Pitfalls
- `left`/`right`/`margin-left` scattered in CSS: grep for `left|right` and convert.
- Mirroring every icon: play, check, plus, logos and clocks must not flip.
- Italic Arabic and letter-spacing on Arabic: both break letter joining. Use weight or colour for emphasis.
- Bidi bugs in titles like "ClaudeMax 1.0 متاح": wrap the Latin part in `<bdi>` or `<span dir="ltr">`.

## Done when
- [ ] `grep -nE "margin-(left|right)|padding-(left|right)|[^-]left:|[^-]right:" *.css` returns only intentional physical rules.
- [ ] Switching `dir` mirrors layout, drawers, carousels and arrows correctly.
- [ ] Phone numbers, prices and order IDs render in the right order.
- [ ] Arabic text uses IBM Plex Sans Arabic with no letter-spacing.
