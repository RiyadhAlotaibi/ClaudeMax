---
id: auto-puppeteer-installed-browser
title: Puppeteer with an installed Edge or Chrome
category: automation
tags: [puppeteer, puppeteer-core, edge, chrome, node, devtools-protocol]
summary: Use puppeteer-core with the Edge or Chrome already on the PC, a separate profile, and clean shutdown, so no 300 MB browser download is needed.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Puppeteer with an installed Edge or Chrome

**Use when:** a quick Node automation is needed and the PC already has Edge or Chrome, or disk and bandwidth are limited.

## Quick start
```bash
npm i puppeteer-core          # (ask first) no browser download
```
```js
// shot.mjs   run: node shot.mjs https://localhost:5173
import puppeteer from 'puppeteer-core';
import os from 'node:os'; import path from 'node:path';

const EDGE = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const browser = await puppeteer.launch({
  executablePath: EDGE,                       // or CHROME
  headless: true,
  userDataDir: path.join(os.tmpdir(), 'cm-puppeteer-profile'),   // never the real profile
  args: ['--no-first-run', '--no-default-browser-check'],
});
try {
  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 2 });
  await page.goto(process.argv[2] ?? 'https://example.com', { waitUntil: 'networkidle2' });
  await page.screenshot({ path: 'page.png', fullPage: true });
} finally {
  await browser.close();
}
```

## Core moves
- Paths: macOS Chrome `/Applications/Google Chrome.app/Contents/MacOS/Google Chrome`; Linux `/usr/bin/google-chrome` or `/usr/bin/chromium`. Find on Windows with `Get-Command msedge, chrome -ErrorAction SilentlyContinue` or check both Program Files folders.
- Full `puppeteer` package can also target the installed browser: `puppeteer.launch({ channel: 'chrome' })`.
- Wait for elements, not time: `await page.waitForSelector('[data-ready="true"]')`; click with `await page.locator('button::-p-text(Save)').click()`.
- Read page data: `await page.$$eval('h2', els => els.map(e => e.textContent.trim()))`.
- Capture console errors: `page.on('console', m => m.type() === 'error' && console.log(m.text()))`.
- Attach to an already open debug browser the user started: `msedge --remote-debugging-port=9222 --user-data-dir=C:\temp\dbg`, then `puppeteer.connect({ browserURL: 'http://127.0.0.1:9222' })`.

## Pitfalls
- Using the user's main `User Data` folder locks the profile (browser must be closed) and exposes their cookies to the script. Always use a separate `userDataDir`.
- Leaving browsers running after a crash. The `try/finally` close prevents zombie processes; clean up with `Get-Process msedge | Where-Object { $_.Path -like '*Edge*' }` only for processes you started.
- `puppeteer-core` version must roughly match the browser major version; update it when the browser updates and the protocol breaks.

## Done when
- [ ] The script runs with the installed browser and no download.
- [ ] A separate temporary profile is used.
- [ ] The browser always closes, even on errors.
