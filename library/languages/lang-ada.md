---
id: lang-ada
title: Ada
category: languages
tags: [ada, spark, gnat, alire, safety-critical, embedded]
summary: Write Ada 2022 and SPARK with GNAT and Alire, using strong types, contracts and tasking for safety-critical and embedded software.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Ada

**Use when:** building avionics, rail, defense or medical software, embedded firmware that must
not fail, or proving absence of runtime errors with SPARK.

## Quick start
```bash
# install Alire from alire.ada.dev (ask first); it fetches the GNAT toolchain and gprbuild
alr init --bin shop && cd shop
alr build && alr run
alr with aunit                             # add a dependency (ask first)
gnatprove -P shop.gpr --level=2            # SPARK proof, if using SPARK
```
```ada
with Ada.Text_IO; use Ada.Text_IO;

procedure Shop is
   type Halalas is range 0 .. 100_000_000;          -- money in halalas, no floats
   subtype Quantity is Integer range 1 .. 99;

   function Total (Price : Halalas; Qty : Quantity) return Halalas
     with Pre  => Price <= Halalas'Last / Halalas (Qty),
          Post => Total'Result = Price * Halalas (Qty)
   is
   begin
      return Price * Halalas (Qty);
   end Total;

   Sum : constant Halalas := Total (25_000, 3);
begin
   Put_Line ("Total:" & Halalas'Image (Sum) & " halalas");
end Shop;
```

## Core moves
- Define distinct numeric types (`type Meters is new Float`) so units cannot be mixed by accident.
- Range constraints and subtypes raise `Constraint_Error` at runtime or are proven safe by SPARK.
- Contracts: `Pre`, `Post`, `Type_Invariant`; enable checks with `-gnata`.
- Packages split spec (`.ads`) and body (`.adb`); keep the spec small and documented.
- Tasking: `task` types and `protected` objects give race-free shared state without manual locks.
- SPARK subset (`pragma SPARK_Mode`) plus `gnatprove` proves no overflow, no index errors.
- Tests with AUnit; style checks with `-gnatwa -gnaty`.

## Pitfalls
- Arithmetic on constrained types raises at runtime; handle or prove it, do not ignore warnings.
- Strings are fixed-length arrays; use `Ada.Strings.Unbounded` for variable text.
- Elaboration order issues across packages; use `pragma Elaborate_All` or the static model in GNAT.
- Proving everything at once is slow; start SPARK at `--level=0` and raise gradually.

## Done when
- [ ] Builds with `-gnatwa -gnata` and no warnings.
- [ ] AUnit tests pass.
- [ ] Critical units proven with `gnatprove` at the agreed level.
