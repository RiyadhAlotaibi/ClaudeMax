---
id: lang-wat
title: WebAssembly text (WAT)
category: languages
tags: [webassembly, wasm, wat, wabt, wasmtime, low-level]
summary: Read and write WebAssembly text format, assemble with wabt or wasm-tools, and run modules in Node, browsers or wasmtime.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# WebAssembly text (WAT)

**Use when:** inspecting compiler output, hand-writing a tiny hot function, debugging a `.wasm` module, or learning how Wasm memory and the stack machine work.

## Quick start
```bash
# (ask first) install tools: brew install wabt wasmtime   /   cargo install wasm-tools
wat2wasm add.wat -o add.wasm
wasm2wat app.wasm -o app.wat            # disassemble
wasm-tools validate add.wasm
wasm-tools print add.wasm
wasmtime run --invoke add add.wasm 2 40
```

## Snippet
```wat
(module
  ;; exported memory: one 64 KiB page
  (memory (export "memory") 1)
  (data (i32.const 0) "Riyadh")

  ;; add two i32 values
  (func $add (export "add") (param $a i32) (param $b i32) (result i32)
    local.get $a
    local.get $b
    i32.add)

  ;; sum n i32 values starting at byte offset ptr
  (func (export "sum") (param $ptr i32) (param $n i32) (result i32)
    (local $acc i32) (local $i i32)
    (block $done
      (loop $next
        (br_if $done (i32.ge_u (local.get $i) (local.get $n)))
        (local.set $acc
          (i32.add (local.get $acc)
            (i32.load (i32.add (local.get $ptr) (i32.shl (local.get $i) (i32.const 2))))))
        (local.set $i (i32.add (local.get $i) (i32.const 1)))
        (br $next)))
    (local.get $acc)))
```
```js
// run.mjs (Node 18+)
import { readFile } from "node:fs/promises";
const { instance } = await WebAssembly.instantiate(await readFile("add.wasm"));
const { add, sum, memory } = instance.exports;
new Int32Array(memory.buffer, 64, 3).set([5, 6, 7]);
console.log(add(2, 40), sum(64, 3));   // 42 18
```

## Core moves
- Wasm is a stack machine: instructions pop operands and push results; folded S-expressions are sugar for the same thing.
- Four core number types: `i32`, `i64`, `f32`, `f64`; signedness lives in the instruction (`i32.div_s` vs `i32.div_u`).
- Control flow: `block` (br jumps to end), `loop` (br jumps to start), `if`/`else`, `br_if`, `br_table`.
- Linear memory is a byte array; loads and stores take a byte address plus optional `offset=` and `align=`.
- Strings and arrays cross the JS boundary as pointer plus length into `memory.buffer`.
- Imports declare host functions: `(import "env" "log" (func $log (param i32)))`.

## Pitfalls
- Out-of-bounds memory access traps; check lengths before loads.
- `memory.grow` detaches existing JS `ArrayBuffer` views; recreate typed arrays after growth.
- Integer division by zero and `i32.trunc_f32_s` on NaN trap; guard or use `trunc_sat`.
- Element size matters: index `i` of an i32 array is byte offset `i * 4` (`i32.shl` by 2).
- Hand-written WAT rarely beats a compiler; write it for learning, glue or tiny kernels.

## Done when
- [ ] `wasm-tools validate` passes.
- [ ] Exports are called from a host test with known inputs and outputs.
- [ ] Memory bounds are checked for every pointer argument.
- [ ] Module size and exports listed with `wasm-tools print` or `wasm-objdump -x`.
