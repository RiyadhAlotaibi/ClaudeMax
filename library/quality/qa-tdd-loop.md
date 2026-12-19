---
id: qa-tdd-loop
title: The TDD Loop
category: quality
tags: [tdd, red-green-refactor, workflow, design]
summary: Drive code with the red-green-refactor loop: one failing test, the simplest pass, then refactor, in small verified steps.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# The TDD Loop

**Use when:** Building new logic with clear rules (pricing, validation, parsing, permissions) or fixing a bug so it never comes back.

## Quick start
```text
1 RED       write one small failing test for the next behaviour; run it, see the expected failure message
2 GREEN     write the simplest code that passes; run all tests
3 REFACTOR  remove duplication, improve names; tests stay green
4 COMMIT    small commit; pick the next test from the list
```
```ts
// Test list for coupon rules, one at a time
// [x] 10% coupon on 200 SAR cart -> 180
// [ ] coupon cannot make total negative
// [ ] expired coupon is rejected
// [ ] max one coupon per order
it('coupon cannot make total negative', () => {
  expect(applyCoupon(cart(50), fixed(80)).total).toBe(0);   // RED first
});
```

## Core moves
- Start with a test list on paper or in comments; pick the simplest next case.
- Watch the test fail for the right reason before writing code; a test that never failed proves nothing.
- Steps should take 1 to 5 minutes; if green takes longer, the step is too big, so write a smaller test.
- Fake it, then triangulate: return a constant, add a second example, then generalize.
- Refactor only on green, and refactor tests too.
- Bug fixing: first write a test that reproduces the bug, see it fail, then fix.
- Run tests in watch mode (`vitest`, `pytest-watch`, `dotnet watch test`) for an instant loop.

## Pitfalls
- Writing many tests up front, then all the code; you lose the feedback loop.
- Testing private methods; test through the public behaviour.
- Skipping refactor, which leaves a pile of special cases.
- Using TDD dogmatically for exploratory UI work; spike first, then test what stays.

## Done when
- [ ] Every behaviour in the test list has a test that was seen failing first.
- [ ] All tests are green and the code has been refactored.
- [ ] Commits are small and each one passes.
- [ ] Bug fixes include a reproducing test.
