---
id: lang-asm-x86-64
title: x86-64 Assembly (NASM)
category: languages
tags: [assembly, nasm, x86-64, low-level, syscalls, abi]
summary: Write, link and debug x86-64 NASM code for Linux and Windows, call C from asm and follow the System V and Microsoft x64 ABIs.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# x86-64 Assembly (NASM)

**Use when:** you need hand-written x86-64 code: a hot loop, a bootloader stage, a shellcode-free
learning exercise, reading compiler output, or calling into C from a tiny `.asm` file.

## Quick start
```bash
sudo apt install nasm gdb binutils        # (ask first)
nasm -f elf64 -g -F dwarf hello.asm -o hello.o
ld hello.o -o hello && ./hello; echo "exit=$?"
```
```nasm
default rel
section .data
    msg db "Hello, Riyadh", 10
    len equ $ - msg
section .text
    global _start
_start:
    mov  eax, 1          ; sys_write
    mov  edi, 1          ; fd = stdout
    lea  rsi, [msg]
    mov  edx, len
    syscall
    mov  eax, 60         ; sys_exit
    xor  edi, edi
    syscall
```

## Core moves
- System V (Linux, macOS): args in `rdi, rsi, rdx, rcx, r8, r9`, return in `rax`; callee-saved `rbx, rbp, r12-r15`.
- Microsoft x64 (Windows): args in `rcx, rdx, r8, r9`, reserve 32 bytes of shadow space before every `call`.
- Keep `rsp` 16-byte aligned at each `call`; on entry to a function it is off by 8 (the return address).
- Writing a 32-bit register (`mov eax, 1`) zero-extends into the full 64-bit register: shorter and faster.
- Use `default rel` and `lea reg, [label]` so code is position independent (PIE is the default on modern Linux).
- To call `printf`, export `main`, set `xor eax, eax` (no vector args) and link with `gcc hello.o -o hello`.
- Windows: `nasm -f win64 x.asm` then `link x.obj /subsystem:console /entry:main kernel32.lib`.
- Read compiler output for ideas: `gcc -O2 -S -masm=intel f.c` or godbolt.org.
- Debug: `gdb ./hello`, then `layout regs`, `starti`, `si`, `x/s $rsi`, `info registers rax`.

## Pitfalls
- Segfault inside `printf` or SSE code: stack was not 16-byte aligned; `sub rsp, 8` (or push a register) first.
- `syscall` clobbers `rcx` and `r11`; do not keep live values there across it.
- Absolute addresses like `mov rsi, msg` fail to link as PIE; use `lea rsi, [rel msg]` or link with `-no-pie`.
- Forgetting to restore callee-saved registers breaks the C caller in random later places.
- `mul`/`div` implicitly use `rdx:rax`; zero `edx` (or `cqo` for signed) before `div`.

## Done when
- [ ] `nasm` assembles with no warnings and the binary exits with the expected code.
- [ ] Every function preserves callee-saved registers and stack alignment (checked in gdb).
- [ ] Calls into C work from a `main` linked with `gcc`.
- [ ] Comments name each register's role at the top of every routine.
