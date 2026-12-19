---
name: languages
description: 100+ programming languages and 8 spoken languages in ClaudeMax. Use to start, read, convert or fix code in any language (Assembly, C, C++, C#, VB.NET, Visual Basic, .NET for Windows, Java, Python, JavaScript, TypeScript, Ruby, PHP, Go, Rust, Swift, Kotlin, SQL dialects, shells and many more), to translate code between languages, or to work and write in Arabic, English, Turkish, Persian, Urdu, French, Spanish or Indonesian.
---

<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Languages

## Programming languages

Every language has a playbook with setup, the project layout, run, test, format and lint commands, the idioms that matter and the classic pitfalls.

```bash
node <plugin-root>/scripts/library.mjs list languages      # all of them
node <plugin-root>/scripts/library.mjs show lang-csharp
node <plugin-root>/scripts/library.mjs search "assembly x86"
node <plugin-root>/scripts/library.mjs list databases      # SQL, NoSQL, vector, time series
```

Families covered: systems (C, C++, Rust, Zig, Odin, D, Nim, Ada, Assembly for x86-64, ARM64 and RISC-V), .NET (C#, F#, VB.NET, Windows desktop), JVM (Java, Kotlin, Scala, Clojure, Groovy), web (HTML, CSS, Sass, JavaScript, TypeScript, Node.js, Deno, Bun, WebAssembly), scripting (Python, Ruby, PHP, Perl, Lua, PowerShell, Bash, Batch, AutoHotkey, VBScript, VBA), mobile (Swift, Objective-C, Dart, Kotlin), functional (Haskell, OCaml, Elixir, Erlang, Elm, F#, Racket, Lisp), data and science (R, Julia, MATLAB, Fortran, SQL dialects), GPU (CUDA, GLSL, HLSL, WGSL, OpenCL), smart contracts (Solidity, Vyper, Move), config and build (YAML, TOML, JSON, Dockerfile, Terraform, Nix, CMake, Make), proof (Lean, Coq, Idris) and more.

## Working in an unfamiliar language

1. Read its playbook first, then the project's own build files.
2. Use the language's own tools: its formatter, its linter, its test runner, its package manager. Do not hand-format.
3. Write idiomatic code for that language, not translated Python.
4. Run it. If the toolchain is missing, give the install command (ask first) or use a container.

## Converting code between languages

1. Write or keep tests in the source language that pin the behaviour.
2. Map concepts, not lines: error handling, memory ownership, async model, integer sizes, string encoding, nulls.
3. Port module by module; run the same test cases against the new code.
4. List what did not map cleanly (for example unsigned overflow, goto, pointer arithmetic, reflection).

## Spoken languages

ClaudeMax works and writes in eight languages: Arabic, English, Turkish, Persian, Urdu, French, Spanish and Indonesian.

- Reply in the language the user writes in. Arabic users get Gulf friendly Arabic by default; switch to formal Modern Standard Arabic for official documents.
- Right to left (Arabic, Persian, Urdu): set `dir="rtl"` and `lang`, use logical CSS properties (`margin-inline-start`, `text-align: start`), mirror arrows and progress, keep numbers and code left to right, pick fonts from `claudemax:fonts` (Persian and Urdu need fonts with their extra letters, Urdu reads best in Nastaliq).
- Translation: keep meaning and tone, not word order. Keep brand names, code and placeholders such as `{name}` untouched. Adapt dates, numbers, currency and examples to the region.
- Interfaces: put every string in a translation file, never in the code; allow 30 to 40 percent longer text in German-style languages and short Arabic labels to grow too.
