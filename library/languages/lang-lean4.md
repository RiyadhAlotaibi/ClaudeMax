---
id: lang-lean4
title: Lean 4
category: languages
tags: [lean, lean4, theorem-proving, mathlib, lake, functional]
summary: Program and prove in Lean 4 with elan and lake, write verified functions, use Mathlib with its build cache and tactics like simp and omega.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Lean 4

**Use when:** formalizing mathematics, proving properties of algorithms, or writing functional
programs with machine-checked guarantees.

## Quick start
```bash
curl https://raw.githubusercontent.com/leanprover/elan/master/elan-init.sh -sSf | sh   # (ask first)
lake new shop && cd shop
lake build && lake exe shop
lake new mathproj math && cd mathproj && lake exe cache get     # Mathlib project, downloads prebuilt cache
```
```lean
def total (prices : List Nat) : Nat :=
  prices.foldl (fun acc p => acc + p) 0

def vat (halalas : Nat) : Nat := halalas * 115 / 100

theorem total_nil : total [] = 0 := rfl

theorem total_append_single (xs : List Nat) (x : Nat) :
    total (xs ++ [x]) = total xs + x := by
  simp [total, List.foldl_append]

example (a b : Nat) (h : a < b) : a + 1 <= b := by omega

def main : IO Unit := do
  let prices := [25000, 9000, 14000]
  IO.println s!"total: {total prices} halalas, with VAT: {vat (total prices)}"
```

## Core moves
- The `lean-toolchain` file pins the compiler; elan picks it automatically per project.
- Use the VS Code Lean 4 extension and read the infoview goal state after every tactic.
- Core tactics: `simp`, `omega` (linear arithmetic over Nat/Int), `decide`, `induction`, `cases`, `exact?`, `apply?`.
- `#eval` runs code inside the file, `#check` shows a type, `#print axioms thm` lists what a proof relies on.
- Mathlib: never build it from scratch, run `lake exe cache get` after every `lake update`.
- Structure proofs as small lemmas; `theorem` for reusable facts, `example` for quick checks.
- Programs compile to C: `lake build` produces a native executable in `.lake/build/bin`.

## Pitfalls
- `sorry` compiles with a warning; search for it before claiming a proof is done.
- Toolchain mismatch between your project and Mathlib causes thousands of errors; update both together.
- `simp` that closes goals today may break after a Mathlib bump; prefer `simp only [...]` in stable proofs.
- Natural number subtraction truncates (`3 - 5 = 0`); use `Int` when sign matters.

## Done when
- [ ] `lake build` succeeds with no `sorry` warnings.
- [ ] `#print axioms` on main theorems shows only standard axioms.
- [ ] Toolchain and Mathlib revision pinned in `lean-toolchain` and `lake-manifest.json`.
