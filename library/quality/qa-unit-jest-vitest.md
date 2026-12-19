---
id: qa-unit-jest-vitest
title: Unit Testing with Vitest and Jest
category: quality
tags: [javascript, typescript, vitest, jest]
summary: Write fast, isolated JS and TS unit tests with Vitest or Jest: setup, mocks, fake timers, snapshots and coverage.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Unit Testing with Vitest and Jest

**Use when:** Testing JavaScript or TypeScript functions, hooks or modules in Node, Vite, Next.js or React projects.

## Quick start
```bash
npm i -D vitest @vitest/coverage-v8        # (ask first)
npx vitest            # watch mode
npx vitest run --coverage
```
```ts
// src/price.test.ts
import { describe, it, expect, vi } from 'vitest';
import { totalWithVat } from './price';
describe('totalWithVat', () => {
  it('adds 15% Saudi VAT and rounds to halalas', () => {
    expect(totalWithVat(100)).toBe(115);
    expect(totalWithVat(9.99)).toBe(11.49);
  });
  it('rejects negative amounts', () => {
    expect(() => totalWithVat(-1)).toThrow(/negative/);
  });
});
```

## Core moves
- Pick Vitest for Vite/ESM/TS projects (no transform config); Jest for existing Jest codebases or React Native.
- Arrange, Act, Assert with one behaviour per test and a name that reads as a sentence.
- Mock at boundaries only: `vi.mock('./mailer')`, `vi.spyOn(api, 'fetchUser').mockResolvedValue(user)`; restore with `vi.restoreAllMocks()` in `afterEach`.
- Time: `vi.useFakeTimers(); vi.setSystemTime(new Date('2026-12-19'))`; advance with `vi.advanceTimersByTime(1000)`.
- Use `it.each([[1, 1.15], [10, 11.5]])('vat(%d)=%d', ...)` for table-driven cases.
- Async: `await expect(promise).rejects.toThrow()`; never forget the `await`.
- Snapshots only for stable serialized output; prefer explicit assertions, and review snapshot diffs like code.
- React components: `@testing-library/react` with `screen.getByRole('button', { name: 'إضافة للسلة' })`.

## Pitfalls
- Tests sharing module state; reset with `beforeEach` or `vi.resetModules()`.
- Over-mocking internals makes tests pass while the real thing breaks.
- Floating promises: a missing `await` lets failures happen after the test ends.
- `jsdom` environment for pure Node code slows the run; set `environment: 'node'` by default.

## Done when
- [ ] `npx vitest run` passes locally and in CI.
- [ ] Each public function has happy-path and edge-case tests.
- [ ] No test depends on order, network or real time.
- [ ] Suite runs in under 30 seconds for typical projects.
