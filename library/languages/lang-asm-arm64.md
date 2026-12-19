---
id: lang-asm-arm64
title: ARM64 Assembly (AArch64)
category: languages
tags: [assembly, arm64, aarch64, apple-silicon, linux, abi]
summary: Write and debug AArch64 assembly for Linux and Apple Silicon, follow the AAPCS64 calling convention and cross-run with QEMU.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# ARM64 Assembly (AArch64)

**Use when:** you target Apple Silicon, Raspberry Pi 4/5, Android or ARM servers (Graviton) and need
hand-tuned code, NEON intrinsics in asm, or to read what the compiler produced.

## Quick start (Linux, GNU as)
```asm
    .global _start
    .text
_start:
    mov     x0, #1              // fd = stdout
    adrp    x1, msg
    add     x1, x1, :lo12:msg   // address of msg
    mov     x2, #len
    mov     x8, #64             // sys_write
    svc     #0
    mov     x0, #0
    mov     x8, #93             // sys_exit
    svc     #0
    .data
msg: .ascii "Hello, Riyadh\n"
len = . - msg
```
```bash
sudo apt install gcc-aarch64-linux-gnu qemu-user   # (ask first)
aarch64-linux-gnu-as hello.s -o hello.o && aarch64-linux-gnu-ld hello.o -o hello
qemu-aarch64 ./hello
```

## Core moves
- AAPCS64: args in `x0-x7`, return in `x0`, callee-saved `x19-x28`, `x29` frame pointer, `x30` link register.
- `sp` must stay 16-byte aligned at all times, not only at calls.
- Prologue `stp x29, x30, [sp, #-16]!` then `mov x29, sp`; epilogue `ldp x29, x30, [sp], #16` and `ret`.
- `mov` encodes only 16-bit chunks; build big constants with `movz` plus `movk x0, #0x1234, lsl #16`.
- Load addresses with `adrp` + `add :lo12:` (range 4 GB); `adr` reaches only 1 MB.
- macOS: syscall number in `x16`, `svc #0x80`, symbols start with `_`, use `@PAGE` and `@PAGEOFF`, never touch `x18`.
- macOS link: `ld hello.o -o hello -lSystem -syslibroot $(xcrun -sdk macosx --show-sdk-path) -e _main -arch arm64`.
- Compare with compiler output: `clang -O2 -S --target=aarch64-linux-gnu f.c`.

## Pitfalls
- Using `w` registers writes zeros to the upper 32 bits of the matching `x` register; that is often what you want, but not for pointers.
- Calling a function without saving `x30` first loses your return address and `ret` jumps into nowhere.
- Linux and macOS syscall numbers differ completely; never copy one table to the other.
- Unaligned `sp` triggers a hardware fault on the first `ldr`/`str` using it.
- Immediate shift and logical immediates have encoding limits; the assembler error "immediate out of range" means split the constant.

## Done when
- [ ] The binary runs natively or under `qemu-aarch64` with the expected exit code.
- [ ] Every non-leaf function saves and restores `x29`, `x30` and any `x19-x28` it uses.
- [ ] `sp` alignment verified in `gdb-multiarch` with `info registers sp`.
- [ ] Platform (Linux or macOS) conventions are stated at the top of the file.
