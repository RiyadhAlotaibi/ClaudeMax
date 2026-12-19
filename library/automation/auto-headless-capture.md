---
id: auto-headless-capture
title: Headless screenshots and PDFs
category: automation
tags: [headless, screenshot, pdf, chrome, edge, playwright, print]
summary: Produce pixel-exact page screenshots and print-quality PDFs from the command line or Playwright, including Arabic fonts and backgrounds.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Headless screenshots and PDFs

**Use when:** a report, invoice or web page must become a PNG or PDF, or design reviews need screenshots at fixed sizes.

## Quick start (no install, installed Edge or Chrome)
```powershell
$edge = "${env:ProgramFiles(x86)}\Microsoft\Edge\Application\msedge.exe"
& $edge --headless=new --disable-gpu --window-size=1440,900 --screenshot="$PWD\page.png" "http://localhost:5173"
& $edge --headless=new --disable-gpu --no-pdf-header-footer --print-to-pdf="$PWD\page.pdf" "file:///$PWD/report.html"
```
macOS: `"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --screenshot=page.png URL`.

## Playwright (more control)
```js
import { chromium } from 'playwright';
const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 });
await p.goto('http://localhost:5173/report', { waitUntil: 'networkidle' });
await p.evaluate(() => document.fonts.ready);                     // wait for Arabic and web fonts
await p.screenshot({ path: 'full.png', fullPage: true });
await p.locator('#chart').screenshot({ path: 'chart.png' });     // one element
await p.emulateMedia({ media: 'print' });
await p.pdf({ path: 'report.pdf', format: 'A4', printBackground: true,
  margin: { top: '16mm', bottom: '16mm', left: '14mm', right: '14mm' } });
await b.close();
```

## Core moves
- `deviceScaleFactor: 2` gives retina-sharp PNGs for slides and social posts.
- Common sizes: 1440x900 desktop, 390x844 phone, 1200x630 Open Graph image, 1080x1350 Instagram portrait.
- `page.pdf` works only in Chromium. Use CSS `@page { size: A4; margin: 16mm }` and `break-inside: avoid` on cards and table rows.
- `printBackground: true` keeps gradients and brand colors; without it backgrounds are white.
- Hide UI chrome for captures with a print stylesheet or `await p.addStyleTag({ content: 'nav, .cookie-bar { display:none !important }' })`.
- Batch many URLs: loop over a list and reuse one browser; create a new page per URL and close it after.
- Compress PNGs after capture with `auto-image-batch`.

## Pitfalls
- Fonts not loaded yet produce fallback glyphs, especially Arabic. Always await `document.fonts.ready`.
- Lazy images stay blank in full-page shots. Scroll first: `await p.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 800) { scrollTo(0, y); await new Promise(r => setTimeout(r, 100)); } })`.
- The old `--headless` mode renders differently from real Chrome; use `--headless=new`.
- Capturing sites that require the user's sign-in belongs to `auto-claude-in-chrome`, not headless scripts.

## Done when
- [ ] PNGs are the requested size and sharp at 2x.
- [ ] PDFs have correct page size, margins, backgrounds and no clipped rows.
- [ ] Fonts and images are fully loaded in the output.
