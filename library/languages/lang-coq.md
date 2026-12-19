---
id: lang-coq
title: Coq (Rocq)
category: languages
tags: [coq, rocq, theorem-proving, proof-assistant, extraction, opam]
summary: Write verified definitions and proofs in Coq (now Rocq) with opam, _CoqProject builds, tactics, Print Assumptions and OCaml extraction.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Coq (Rocq)

**Use when:** verifying algorithms or protocols, working with CompCert, Iris or Software
Foundations material, or extracting certified code to OCaml.

## Quick start
```bash
opam install rocq-prover                    # (ask first)  older setups: opam install coq
echo "-Q theories Shop" > _CoqProject && echo "theories/Cart.v" >> _CoqProject
coq_makefile -f _CoqProject -o Makefile && make
coqc -Q theories Shop theories/Cart.v       # single file (rocq compile in Rocq 9)
```
```coq
Require Import Arith List Lia.
Import ListNotations.

Fixpoint total (xs : list nat) : nat :=
  match xs with
  | [] => 0
  | x :: rest => x + total rest
  end.

Theorem total_app : forall a b, total (a ++ b) = total a + total b.
Proof.
  induction a as [| x rest IH]; intros b; simpl.
  - reflexivity.
  - rewrite IH. lia.
Qed.

Definition vat (h : nat) : nat := h * 115 / 100.

Require Extraction.
Extraction Language OCaml.
Extraction "cart.ml" total vat.
```

## Core moves
- Work interactively in VsCoq (VS Code) or CoqIDE; step through tactics and read the goal.
- Core tactics: `intros`, `induction`, `destruct`, `simpl`, `rewrite`, `apply`, `reflexivity`, `lia`, `auto`.
- Use `-Q dir Name` logical paths in `_CoqProject` so imports are stable.
- `Print Assumptions thm.` shows every axiom or `Admitted` lemma a theorem depends on.
- Bullets (`-`, `+`, `*`) structure subgoals and make proofs fail loudly when goals change.
- Extract verified functions to OCaml (or Haskell) and wrap them in a normal program.
- Libraries: MathComp/SSReflect for algebra, stdpp and Iris for program logics.

## Pitfalls
- `Admitted.` leaves a hole that still lets the file compile; grep for it before release.
- Heavy automation (`auto`, `eauto`, `intuition`) breaks silently after upgrades; keep it local.
- The Coq to Rocq rename (Rocq 9) changes package and command names; match tutorials to your version.
- `nat` division and subtraction truncate; prove side conditions or use `Z`.

## Done when
- [ ] `make` builds every file with no `Admitted`.
- [ ] `Print Assumptions` on key theorems lists no unexpected axioms.
- [ ] Extracted code compiles and its tests pass.
