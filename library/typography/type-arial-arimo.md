---
id: type-arial-arimo
title: Arial, Arial Bold and the free twin Arimo
category: typography
tags: [arial, arimo, liberation-sans, metric-compatible, fallback, documents]
summary: Use Arial where it is licensed, and Arimo or Liberation Sans as metric-compatible free replacements that keep layouts identical.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Arial, Arial Bold and the free twin Arimo

**Use when:** a document, template or brand specifies Arial or Arial Bold, and you need it to render the same on systems without Arial, or you need a font you can legally ship.

## Facts
- Arial (Monotype) ships with Windows and macOS. You may use it on those systems, but you may not redistribute the font files (self-host as webfont, bundle in apps) without a license.
- Arimo (Steve Matteson, Google) is metric-compatible with Arial: same character widths, so text wraps identically. Weights 400 to 700 with italics, variable on Google Fonts. Covers Latin, Greek, Cyrillic, Hebrew, Vietnamese. Open source.
- Liberation Sans is another metric-compatible free twin, used by LibreOffice and many Linux systems.
- Windows Arial includes Arabic glyphs; Arimo and Liberation Sans do not.

## Quick start
```css
/* Arial look everywhere, Arial-compatible metrics, plus Arabic */
body { font-family: Arial, Arimo, "Liberation Sans", "IBM Plex Sans Arabic", sans-serif; }
strong, .bold { font-weight: 700; }   /* Arial Bold or Arimo Bold */
```
```bash
# Linux servers rendering DOCX to PDF without Arial (ask first: installs fonts)
sudo apt install fonts-croscore fonts-liberation
fc-match Arial   # should report Arimo or Liberation Sans
```

## Core moves
- For PDFs generated on servers (LibreOffice, wkhtmltopdf, Chrome headless), install Arimo or Liberation so Arial requests resolve with identical metrics.
- For web, self-host Arimo instead of Arial; list `Arial` first so Windows and macOS users still get the system font.
- Arial Black and Arial Narrow are separate designs; Arimo does not replace them (Liberation Sans Narrow covers Narrow).
- For Arabic in an Arial-styled document, add an explicit Arabic font; relying on Arial's Arabic only works on Windows.
- Need the Arial feel with a better design? Inter or Helvetica-like grotesques, but metrics will differ.

## Pitfalls
- Shipping `arial.ttf` inside a web app or Docker image. Fix: ship Arimo or Liberation Sans.
- Server PDF reflowing because Arial fell back to DejaVu Sans. Fix: install metric-compatible fonts and check `fc-match`.
- Arabic text disappearing on Linux. Fix: add an Arabic font to the stack.

## Done when
- [ ] No Arial files are redistributed.
- [ ] `fc-match Arial` resolves to a metric-compatible font on servers.
- [ ] Arabic has an explicit fallback.
