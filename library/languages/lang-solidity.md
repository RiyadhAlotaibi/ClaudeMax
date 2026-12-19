---
id: lang-solidity
title: Solidity
category: languages
tags: [solidity, ethereum, evm, foundry, smart-contracts, security]
summary: Write and test secure Solidity contracts with Foundry, OpenZeppelin, checks-effects-interactions, custom errors and Slither.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Solidity

**Use when:** writing, testing or reviewing EVM smart contracts (Ethereum, Base, Arbitrum, Polygon) for tokens, NFTs, vaults or DAOs. Defensive work only: test on local or test networks; deploying to mainnet moves real value (ask first).

## Quick start
```bash
curl -L https://foundry.paradigm.xyz | bash && foundryup   # (ask first) install Foundry
forge init vault && cd vault
forge install OpenZeppelin/openzeppelin-contracts          # (ask first)
forge build
forge test -vvv
forge test --gas-report
forge coverage
anvil                                                       # local chain on 127.0.0.1:8545
pip install slither-analyzer && slither .                  # (ask first) static analysis
```

## Snippet
```solidity
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import {ReentrancyGuard} from "@openzeppelin/contracts/utils/ReentrancyGuard.sol";

contract Vault is ReentrancyGuard {
    mapping(address => uint256) public balanceOf;

    event Deposited(address indexed user, uint256 amount);
    event Withdrawn(address indexed user, uint256 amount);
    error InsufficientBalance(uint256 requested, uint256 available);
    error TransferFailed();

    function deposit() external payable {
        balanceOf[msg.sender] += msg.value;
        emit Deposited(msg.sender, msg.value);
    }

    function withdraw(uint256 amount) external nonReentrant {
        uint256 bal = balanceOf[msg.sender];
        if (amount > bal) revert InsufficientBalance(amount, bal);   // checks
        balanceOf[msg.sender] = bal - amount;                        // effects
        (bool ok, ) = msg.sender.call{value: amount}("");            // interactions
        if (!ok) revert TransferFailed();
        emit Withdrawn(msg.sender, amount);
    }
}
```
```solidity
// test/Vault.t.sol
import {Test} from "forge-std/Test.sol";
import {Vault} from "../src/Vault.sol";
contract VaultTest is Test {
    Vault v; function setUp() public { v = new Vault(); }
    function testFuzz_DepositWithdraw(uint96 amt) public {
        vm.deal(address(this), amt); v.deposit{value: amt}(); v.withdraw(amt);
        assertEq(v.balanceOf(address(this)), 0);
    }
    receive() external payable {}
}
```

## Core moves
- Pin a recent compiler (`pragma solidity ^0.8.24;`); 0.8 reverts on overflow, use `unchecked` only with proof.
- Order every state-changing function as checks, effects, interactions, and add `nonReentrant` on external value transfers.
- Use audited OpenZeppelin building blocks (`ERC20`, `Ownable2Step`, `AccessControl`, `Pausable`) instead of rolling your own.
- Custom errors (`error X(); revert X();`) are cheaper and clearer than revert strings.
- Fuzz and invariant tests in Foundry (`testFuzz_`, `invariant_`) catch edge cases unit tests miss.
- Emit events for every state change that off-chain apps track.

## Pitfalls
- Authorising with `tx.origin` allows phishing through a malicious contract; use `msg.sender`.
- Unbounded loops over user-growable arrays hit the block gas limit and lock funds.
- Ignoring the return value of low-level `call` or of non-standard ERC20 `transfer`; use `SafeERC20`.
- Price reads from a single DEX pool are manipulable within one transaction; use a TWAP or oracle.
- Upgradeable proxies: storage layout must stay append-only; check with `forge inspect` or OpenZeppelin upgrades plugin.

## Done when
- [ ] `forge test` passes including fuzz tests, coverage over 90 percent on core contracts.
- [ ] `slither .` shows no high or medium findings left unexplained.
- [ ] Deployed and exercised on a local `anvil` fork or a testnet first.
- [ ] Mainnet deployment and any key handling done by the user, never with keys pasted into chat.
