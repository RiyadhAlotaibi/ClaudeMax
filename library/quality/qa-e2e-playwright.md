---
id: qa-e2e-playwright
title: End-to-End Testing with Playwright
category: quality
tags: [e2e, playwright, browser-testing, ci]
summary: Write stable end-to-end browser tests with Playwright locators, auto-waiting, auth state reuse, traces and CI sharding.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# End-to-End Testing with Playwright

**Use when:** Testing critical user journeys (signup, search, cart, checkout, admin) across Chromium, Firefox and WebKit.

## Quick start
```bash
npm init playwright@latest        # (ask first) installs @playwright/test and browsers
npx playwright test --ui
npx playwright show-trace test-results/**/trace.zip
```
```ts
import { test, expect } from '@playwright/test';
test('guest can buy a product', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('link', { name: 'عطر العود' }).click();
  await page.getByRole('button', { name: 'أضف إلى السلة' }).click();
  await page.getByRole('link', { name: /السلة/ }).click();
  await expect(page.getByTestId('cart-total')).toHaveText('115.00 ر.س');
});
```

## Core moves
- Use user-facing locators: `getByRole`, `getByLabel`, `getByText`, then `getByTestId`; avoid CSS chains and XPath.
- Web-first assertions auto-wait: `await expect(locator).toBeVisible()`; never `waitForTimeout`.
- Log in once in a setup project and reuse `storageState` for all tests.
- Seed data through the API or DB in fixtures, not through the UI.
- Config: `retries: process.env.CI ? 2 : 0`, `trace: 'on-first-retry'`, `webServer` to boot the app.
- Shard in CI: `npx playwright test --shard=1/4` across a matrix.
- Test RTL and Arabic: set `locale: 'ar-SA'` and check `dir="rtl"` layouts.
- Keep e2e for top journeys (10 to 30 tests); push detail down to unit and integration tests.

## Pitfalls
- Tests depending on each other's data; each test creates what it needs.
- Hard waits and `networkidle` hide real race conditions and slow suites down.
- Testing third-party pages (payment gateways) live; stub with `page.route` or use the gateway's sandbox.
- Retries masking real flakiness; track flaky tests in the report and fix them.

## Done when
- [ ] Critical journeys pass in Chromium, Firefox and WebKit.
- [ ] No `waitForTimeout` in the suite.
- [ ] Traces are uploaded on failure in CI.
- [ ] Suite runs under 10 minutes with sharding.
