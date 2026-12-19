---
id: lang-move
title: Move
category: languages
tags: [move, sui, aptos, smart-contracts, resources, blockchain]
summary: Write safe Move modules for Sui and Aptos with resource abilities, object ownership, unit tests and the Move Prover.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Move

**Use when:** building smart contracts on Sui or Aptos, where assets are typed resources that cannot be copied or dropped by accident. Use devnet or localnet; publishing to mainnet costs real tokens (ask first).

## Quick start
```bash
# Sui (ask first: install with suiup or brew install sui)
sui move new counter && cd counter
sui move build
sui move test
sui client publish --gas-budget 100000000      # (ask first) publishes to the active network

# Aptos (ask first: brew install aptos)
aptos move init --name counter
aptos move compile && aptos move test
aptos move prove                               # formal verification with the Move Prover
```

## Snippet
```move
// Sui Move, 2024 edition: sources/counter.move
module counter::counter;

public struct Counter has key {
    id: UID,
    owner: address,
    value: u64,
}

const ENotOwner: u64 = 0;

public fun create(ctx: &mut TxContext) {
    transfer::share_object(Counter { id: object::new(ctx), owner: ctx.sender(), value: 0 })
}

public fun increment(c: &mut Counter) {
    c.value = c.value + 1;
}

public fun reset(c: &mut Counter, ctx: &TxContext) {
    assert!(c.owner == ctx.sender(), ENotOwner);
    c.value = 0;
}

#[test]
fun test_increment() {
    let mut ctx = tx_context::dummy();
    let mut c = Counter { id: object::new(&mut ctx), owner: @0xA, value: 0 };
    increment(&mut c);
    assert!(c.value == 1, 1);
    let Counter { id, owner: _, value: _ } = c;
    id.delete();
}
```

## Core moves
- Abilities define what a type may do: `copy`, `drop`, `store`, `key`. Assets get `key` (and `store` if transferable), never `copy`.
- Sui objects carry `id: UID`; choose owned (`transfer::transfer`), shared (`share_object`) or frozen (`freeze_object`) deliberately.
- Aptos stores resources under accounts: `move_to`, `borrow_global_mut<T>(addr)`, `acquires T`.
- Authorisation comes from who holds an object or capability (`AdminCap` pattern), not from address checks alone.
- Abort with named constants: `assert!(cond, EThing)`; tests use `#[test]` and `#[expected_failure(abort_code = ...)]`.
- Use `aptos move prove` with `spec` blocks for invariants on critical modules.

## Pitfalls
- Sui and Aptos Move differ (objects vs global storage, standard library names); do not paste code between them.
- Shared objects are open to every transaction; every mutating function must check permissions itself.
- Integer overflow aborts, but division rounding and `u64` limits still need care in price math.
- Package upgrades must keep struct layouts and public function signatures compatible.
- Losing the `UpgradeCap` or admin capability means no future fixes; store it safely.

## Done when
- [ ] `sui move test` or `aptos move test` passes, including expected-failure cases.
- [ ] Every function touching shared objects or resources has an ownership or capability check.
- [ ] Published and exercised on devnet or localnet before mainnet.
- [ ] Prover run (Aptos) or invariants documented for core logic.
