---
id: qa-accessibility-testing-axe
title: Accessibility Testing with axe
category: quality
tags: [accessibility, axe, wcag, playwright]
summary: Automate WCAG 2.2 AA checks with axe-core in Playwright, Jest and CI, then cover the rest with keyboard and screen reader passes.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Accessibility Testing with axe

**Use when:** Building or launching a website or app that must be usable by everyone, including Arabic RTL interfaces.

## Quick start
```ts
import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
test('home has no detectable a11y violations', async ({ page }) => {
  await page.goto('/');
  const results = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'])
    .exclude('#third-party-chat')
    .analyze();
  expect(results.violations).toEqual([]);
});
```
```bash
npx @axe-core/cli https://localhost:3000 --tags wcag2aa
```

## Core moves
- Automated tools catch roughly a third to a half of issues; always add a keyboard-only pass and a screen reader pass (NVDA on Windows, VoiceOver on macOS and iOS, TalkBack on Android).
- Run axe on key pages and states (menus open, modals open, form errors shown), not only the initial load.
- Component level: `jest-axe` or `vitest-axe` with `expect(await axe(container)).toHaveNoViolations()`.
- Common fixes: real `<button>` elements, labels on inputs, alt text, 4.5:1 text contrast, visible focus rings, `lang="ar" dir="rtl"` on Arabic pages.
- Keyboard: every action reachable with Tab, Enter, Space, Escape; focus trapped in modals and returned on close.
- Respect `prefers-reduced-motion` for heavy animations.
- Use Lighthouse accessibility and the axe DevTools extension during development for quick feedback.

## Pitfalls
- Excluding whole regions to make tests green; exclude only third-party widgets you cannot change and report them to the vendor.
- `aria-label` on everything instead of semantic HTML; no ARIA is better than wrong ARIA.
- Gold-on-white brand colours often fail contrast; check each token pair.
- Icon-only buttons with no accessible name.

## Done when
- [ ] axe reports zero violations on key pages and states in CI.
- [ ] A keyboard-only walkthrough of main journeys succeeds.
- [ ] A screen reader pass in Arabic and English was done.
- [ ] Colour tokens meet WCAG AA contrast.
