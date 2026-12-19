---
id: lang-vyper
title: Vyper
category: languages
tags: [vyper, ethereum, evm, smart-contracts, titanoboa, security]
summary: Write auditable EVM contracts in Vyper 0.4 with Pythonic syntax, built-in reentrancy locks, bounded loops and titanoboa tests.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Vyper

**Use when:** building or reviewing EVM contracts where simplicity and auditability matter (DeFi pools, vaults, Curve-style code), or the project already uses Vyper. Test locally; mainnet deployment moves real value (ask first).

## Quick start
```bash
pip install "vyper>=0.4.1" titanoboa pytest     # (ask first) use a virtual env
vyper --version
vyper contracts/Vault.vy                        # bytecode
vyper -f abi contracts/Vault.vy                 # ABI JSON
pytest -q
```

## Snippet
```python
# pragma version ~=0.4.1
# contracts/Vault.vy

event Deposited:
    user: indexed(address)
    amount: uint256

owner: public(address)
balanceOf: public(HashMap[address, uint256])

@deploy
def __init__():
    self.owner = msg.sender

@external
@payable
def deposit():
    self.balanceOf[msg.sender] += msg.value
    log Deposited(user=msg.sender, amount=msg.value)

@external
@nonreentrant
def withdraw(amount: uint256):
    assert self.balanceOf[msg.sender] >= amount, "insufficient"
    self.balanceOf[msg.sender] -= amount
    send(msg.sender, amount)
```
```python
# tests/test_vault.py
import boa

def test_deposit_withdraw():
    vault = boa.load("contracts/Vault.vy")
    user = boa.env.generate_address()
    boa.env.set_balance(user, 10**18)
    with boa.env.prank(user):
        vault.deposit(value=10**17)
        vault.withdraw(10**17)
    assert vault.balanceOf(user) == 0
```

## Core moves
- Pin the compiler with `# pragma version ~=0.4.1` at the top of every contract.
- Vyper 0.4 syntax: `@deploy` on `__init__`, `@nonreentrant` without a key, modules via `import` and `initializes:`.
- No inheritance, no modifiers, no inline assembly, no operator overloading: the code you read is the code that runs.
- Loops must be bounded: `for i: uint256 in range(MAX_ITEMS):` and `DynArray[address, 100]`.
- Arithmetic is checked by default; overflow reverts.
- Fast tests and fuzzing with titanoboa (`boa.load`, `boa.env.prank`) plus Hypothesis; Ape or Moccasin for deployment scripts.

## Pitfalls
- Compiler versions 0.2.15, 0.2.16 and 0.3.0 had a broken reentrancy lock that led to the 2023 Curve pool exploits; never deploy with those, use a current audited release.
- `send()` forwards only 2300 gas and fails for contract recipients; use `raw_call` with `revert_on_failure=True` when needed, still behind `@nonreentrant`.
- Old tutorials use 0.3.x syntax (`@external def __init__`, `@nonreentrant("lock")`); it does not compile on 0.4.
- Storage layout matters for upgradeable patterns; Vyper discourages proxies, so design for immutability.

## Done when
- [ ] Contract compiles on the pinned version and ABI is exported.
- [ ] titanoboa tests pass, including revert cases (`with boa.reverts():`).
- [ ] Static check with `slither` (supports Vyper) reviewed.
- [ ] Testnet deployment verified before any mainnet step, done by the user.
