---
id: auto-playwright
title: Playwright browser scripts
category: automation
tags: [playwright, browser-automation, testing, codegen, node, python]
summary: Write reliable Playwright scripts with auto-waiting locators, codegen and traces, in Node or Python, for automation and end-to-end tests.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Playwright browser scripts

**Use when:** a repeatable browser flow is needed (login to a local app, click through a wizard, verify a page), or an end-to-end test suite.

## Quick start (Node)
```bash
npm init playwright@latest            # (ask first) installs @playwright/test and browsers
npx playwright install chromium       # (ask first) only Chromium, about 150 MB
npx playwright codegen http://localhost:3000   # record clicks into code
```
```js
// flow.mjs   run: node flow.mjs
import { chromium } from 'playwright';
const browser = await chromium.launch({ headless: false, slowMo: 100 });
const page = await browser.newPage();
await page.goto('http://localhost:3000/login');
await page.getByLabel('Email').fill('test@example.test');
await page.getByRole('button', { name: 'Continue' }).click();
await page.getByRole('heading', { name: 'Dashboard' }).waitFor();
await page.screenshot({ path: 'dashboard.png', fullPage: true });
await browser.close();
```

## Python
```bash
pip install playwright && playwright install chromium   # (ask first)
```
```python
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page()
    pg.goto("http://localhost:3000"); print(pg.title()); b.close()
```

## Core moves
- Locator priority: `getByRole` > `getByLabel` > `getByText` > `getByTestId` > CSS. Avoid XPath and nth-child chains.
- Never use fixed sleeps; locators auto-wait. For network, use `await page.waitForResponse(r => r.url().includes('/api/save') && r.ok())`.
- Tests: `npx playwright test --ui` for interactive runs, `--headed` to watch, `--project=chromium` to limit browsers.
- Traces for failures: `npx playwright test --trace on` then `npx playwright show-trace trace.zip`.
- Reuse sign-in for local test accounts: save `await context.storageState({ path: 'auth.json' })` and load with `browser.newContext({ storageState: 'auth.json' })`. Add `auth.json` to `.gitignore`.
- Use the installed browser instead of downloading: `chromium.launch({ channel: 'msedge' })` or `'chrome'`.
- Arabic UI: `browser.newContext({ locale: 'ar-SA', timezoneId: 'Asia/Riyadh' })`.

## Pitfalls
- Pointing scripts at the user's real accounts or third-party sites that forbid automation. Automate the user's own apps and test environments.
- Hard-coded credentials in scripts. Read test values from `.env.test` and never commit real secrets.
- Running headless only and missing layout bugs. Run headed once while developing.

## Done when
- [ ] The script or test passes twice in a row headless.
- [ ] No `waitForTimeout` calls remain.
- [ ] Secrets and `auth.json` are git-ignored.
- [ ] A trace or screenshot exists for any failure.
