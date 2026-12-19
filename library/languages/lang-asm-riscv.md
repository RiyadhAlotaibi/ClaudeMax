---
id: lang-asm-riscv
title: RISC-V Assembly
category: languages
tags: [assembly, risc-v, rv64, embedded, qemu, rars]
summary: Write RV32/RV64 RISC-V assembly, use the standard ABI and pseudo-instructions, and run it on QEMU, Spike or the RARS simulator.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# RISC-V Assembly

**Use when:** you are learning computer architecture, writing firmware for ESP32-C3, CH32V or
SiFive boards, or checking what a RISC-V compiler emits.

## Quick start
```asm
    .globl _start
    .text
_start:
    li   a0, 1            # fd = stdout
    la   a1, msg          # pseudo: auipc + addi
    li   a2, 14           # length
    li   a7, 64           # sys_write (Linux)
    ecall
    li   a0, 0
    li   a7, 93           # sys_exit
    ecall
    .data
msg: .ascii "Hello, Riyadh\n"
```
```bash
sudo apt install gcc-riscv64-linux-gnu qemu-user   # (ask first)
riscv64-linux-gnu-as hello.s -o hello.o && riscv64-linux-gnu-ld hello.o -o hello
qemu-riscv64 ./hello
```

## Core moves
- ABI names: `a0-a7` args (a0/a1 return), `ra` return address, `sp` stack, `s0-s11` callee-saved, `t0-t6` temporaries.
- `x0` (`zero`) always reads 0; `mv a0, a1` is really `addi a0, a1, 0`.
- No flags register: branch by comparing registers, `beq`, `bne`, `blt`, `bgeu`, or set with `slt`.
- Pseudo-instructions: `li`, `la`, `mv`, `call`, `ret`, `j`, `nop`; read the expansion with `objdump -d`.
- Keep `sp` 16-byte aligned; save `ra` on the stack in any non-leaf function: `addi sp, sp, -16` then `sd ra, 8(sp)`.
- Know the ISA string: `rv64gc` = IMAFD + compressed; bare-metal boards are often `rv32imac`.
- Teaching simulators (RARS, Venus) use their own ecall table: `a7=4` print string, `a7=10` exit.
- Bare metal: `riscv64-unknown-elf-gcc -march=rv32imac -mabi=ilp32 -nostdlib -T link.ld`.

## Pitfalls
- `lw` sign-extends on RV64; use `lwu` for unsigned 32-bit loads.
- Immediates are 12-bit signed (-2048 to 2047); larger values need `lui` + `addi` (let `li` do it).
- Forgetting `-march`/`-mabi` match between objects gives "can't link soft-float with double-float".
- Misaligned loads may trap on real hardware even if QEMU accepts them.

## Done when
- [ ] Program runs in QEMU (or RARS) with the expected output and exit code.
- [ ] Each function saves `ra` and any `s` register it touches.
- [ ] Build flags state `-march` and `-mabi` explicitly.
- [ ] `objdump -d` output reviewed for unexpected pseudo-instruction expansions.
