---
id: qa-test-data-builders
title: Test Data Builders and Factories
category: quality
tags: [test-data, builders, factories, fixtures]
summary: Create readable, valid test data with builders and factories (fishery, factory_boy, Bogus) so tests state only what matters.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Test Data Builders and Factories

**Use when:** Tests repeat large object literals, break when a required field is added, or hide the important value among noise.

## Quick start
```ts
// fishery factory with sensible defaults
import { Factory } from 'fishery';
export const orderFactory = Factory.define<Order>(({ sequence }) => ({
  id: `ord_${sequence}`, number: `RS-${1000 + sequence}`, status: 'pending',
  currency: 'SAR', items: [{ sku: 'OUD-50', qty: 1, priceHalalas: 25000 }], customerId: 'cus_1',
}));
// The test shows only what matters
const paid = orderFactory.build({ status: 'paid' });
const big = orderFactory.build({ items: [{ sku: 'OUD-50', qty: 20, priceHalalas: 25000 }] });
```
```python
import factory
class OrderFactory(factory.Factory):
    class Meta: model = Order
    number = factory.Sequence(lambda n: f"RS-{1000 + n}")
    status = "pending"
    currency = "SAR"
```

## Core moves
- Defaults must produce a valid object; tests override only the fields under test.
- Use sequences for unique fields (emails, order numbers) to avoid collisions in shared databases.
- Name traits for common states: `orderFactory.params({ status: 'refunded' })` or factory_boy `class Params: refunded = factory.Trait(...)`.
- Separate build (in memory) from create (persisted): `build()` for unit tests, `create()` with an `onCreate` hook for integration tests.
- Faker for realistic values, with a fixed seed (`faker.seed(42)`) so failures reproduce; use `ar` locale for Arabic names.
- .NET: Bogus `new Faker<Order>().RuleFor(o => o.Number, f => $"RS-{f.IndexFaker + 1000}")`; Java: builder classes or Instancio.
- Keep factories next to the tests (`tests/factories/`) and type-check them against the real models.

## Pitfalls
- Random data without a seed creates unreproducible failures.
- Factories with deep auto-created relations make each test insert dozens of rows; create relations explicitly.
- Asserting on default values the test did not set couples tests to factory internals.
- Shared mutable fixtures modified by one test and read by another.

## Done when
- [ ] Tests set only the fields relevant to their assertion.
- [ ] Adding a required model field needs one factory change, not edits in every test.
- [ ] Random data is seeded and reproducible.
- [ ] Build and create modes are used appropriately.
