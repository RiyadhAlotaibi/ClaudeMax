---
id: qa-visual-regression
title: Visual Regression Testing
category: quality
tags: [visual-testing, screenshots, playwright, storybook]
summary: Catch unintended UI changes with screenshot comparison in Playwright or Storybook, stable rendering and reviewed baselines.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Visual Regression Testing

**Use when:** A design system, landing page or store theme where CSS changes can silently break layout, especially across LTR and RTL.

## Quick start
```ts
import { test, expect } from '@playwright/test';
test('product card, Arabic RTL', async ({ page }) => {
  await page.goto('/storybook/iframe.html?id=productcard--default&globals=locale:ar');
  await page.addStyleTag({ content: '*,*::before,*::after{animation:none!important;transition:none!important}' });
  await expect(page.getByTestId('product-card')).toHaveScreenshot('product-card-ar.png', {
    maxDiffPixelRatio: 0.01, mask: [page.getByTestId('price-timestamp')] });
});
```
```bash
npx playwright test --update-snapshots      # only after reviewing that the change is intended
```

## Core moves
- Generate baselines in the same environment as CI (the official Playwright Docker image) because fonts and anti-aliasing differ by OS.
- Freeze dynamic content: disable animations, mock dates, mask timestamps, avatars and ads.
- Wait for fonts: `await page.evaluate(() => document.fonts.ready)` before screenshots, essential for Arabic web fonts.
- Screenshot components (Storybook stories) rather than whole pages for focused, stable diffs.
- Cover key viewports (375, 768, 1280) and both `dir=ltr` and `dir=rtl`, light and dark themes.
- Tolerances: `maxDiffPixelRatio: 0.01` or `threshold: 0.2`; tighter for design-system atoms.
- Hosted options for review UIs: Chromatic (Storybook), Percy, Argos; or keep PNGs in git with LFS.

## Pitfalls
- Updating snapshots blindly with `--update-snapshots` turns regressions into baselines.
- Baselines made on a Mac failing on Linux CI.
- Lazy-loaded images captured before load; scroll into view and wait.
- Too many full-page snapshots create noise nobody reviews.

## Done when
- [ ] Baselines are generated in the CI container.
- [ ] Key components have LTR and RTL snapshots at three viewports.
- [ ] Snapshot updates go through PR review with visible diffs.
- [ ] Suite is stable across 10 consecutive runs.
