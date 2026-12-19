---
id: qa-property-based-testing
title: Property-Based Testing
category: quality
tags: [property-testing, hypothesis, fast-check, proptest]
summary: Find edge cases automatically by asserting properties over generated inputs with Hypothesis, fast-check or proptest.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Property-Based Testing

**Use when:** Testing parsers, serializers, money and date math, sorting, encoding, or any function with a large input space.

## Quick start
```python
from hypothesis import given, strategies as st
from shop.money import to_halalas, from_halalas

@given(st.integers(min_value=0, max_value=10**12))
def test_halalas_roundtrip(h):
    assert to_halalas(from_halalas(h)) == h

@given(st.lists(st.integers()))
def test_sort_is_idempotent_and_ordered(xs):
    once = sorted(xs)
    assert sorted(once) == once
    assert all(a <= b for a, b in zip(once, once[1:]))
```
```ts
import fc from 'fast-check';
test('slug never contains spaces', () => {
  fc.assert(fc.property(fc.string(), (s) => !slugify(s).includes(' ')));
});
```

## Core moves
- Good properties: round-trip (`decode(encode(x)) == x`), invariants (total never negative), idempotence, oracle (compare with a slow simple version), metamorphic (sorting a permutation gives the same result).
- The framework shrinks failures to a minimal example; add it as a regular regression test.
- Constrain generators to valid domains (`st.decimals(places=2, min_value=0)`) instead of filtering most inputs away.
- Include Arabic and mixed Unicode text: `st.text()` already does; check normalization and RTL marks.
- Stateful testing: Hypothesis `RuleBasedStateMachine` or fast-check `commands` to test a cart or cache through random action sequences.
- Rust: `proptest! { #[test] fn rt(x in 0u64..1_000_000) { ... } }`; Go: native fuzzing.
- Keep the example database (`.hypothesis/`) out of git but cache it in CI for faster rediscovery.

## Pitfalls
- Restating the implementation as the property; test relationships, not the same formula.
- Heavy `assume()` filtering makes the generator give up; build valid inputs directly.
- Ignoring a shrunk failure as 'unrealistic input'; real users and attackers find those inputs.
- Very slow properties; reduce `max_examples` locally and raise it nightly.

## Done when
- [ ] Parsers and serializers have round-trip properties.
- [ ] Money and date calculations have invariant properties.
- [ ] Every shrunk failure became a named regression test.
- [ ] Property tests run in CI with a fixed seed option for reproduction.
