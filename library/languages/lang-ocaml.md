---
id: lang-ocaml
title: OCaml
category: languages
tags: [ocaml, functional, opam, dune, ml, types]
summary: Build OCaml 5 programs with opam and dune, variants, pattern matching, Result, modules and .mli interfaces, tested with Alcotest.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# OCaml

**Use when:** writing compilers, static analyzers, financial systems, or fast native tools where
a strong type system and quick compile times matter.

## Quick start
```bash
bash -c "sh <(curl -fsSL https://opam.ocaml.org/install.sh)"   # (ask first)  Windows: winget install OCaml.opam
opam init -y && opam switch create 5.2.0 && eval $(opam env)    # (ask first)
opam install dune utop ocaml-lsp-server ocamlformat alcotest    # (ask first)
dune init project shop && cd shop
dune build && dune exec shop && dune test
```
```ocaml
type payment = Mada of string | Card of string | Cash

type product = { name : string; price : float }

let describe = function
  | Mada last4 -> "mada ****" ^ last4
  | Card brand -> brand ^ " card"
  | Cash -> "cash"

let parse_qty s =
  match int_of_string_opt s with
  | Some n when n > 0 -> Ok n
  | _ -> Error (Printf.sprintf "invalid quantity: %s" s)

let () =
  let items = [ { name = "Oud"; price = 250. }; { name = "Musk"; price = 90. } ] in
  items
  |> List.filter (fun p -> p.price > 100.)
  |> List.iter (fun p -> Printf.printf "%-8s %8.2f SAR\n" p.name p.price);
  print_endline (describe (Mada "4242"));
  match parse_qty "x" with Ok n -> Printf.printf "%d\n" n | Error e -> prerr_endline e
```

## Core moves
- Variants plus `match`; enable warning 8 (non-exhaustive) as an error in `dune` flags.
- Write `.mli` interface files for every library module to hide internals.
- `Result` and `Option` for expected failures; exceptions only for truly exceptional cases.
- Functors and first-class modules for dependency injection.
- OCaml 5 domains (`Domain.spawn`) for parallelism, Eio for effects-based I/O.
- `ppx_deriving` (`[@@deriving show, eq]`) and `ppx_yojson_conv` remove boilerplate.
- Explore in `utop`; format with `dune fmt` (ocamlformat); test with Alcotest or ppx_expect.

## Pitfalls
- `==` is physical equality; use `=` for structural comparison.
- Float arithmetic uses `+.`, `*.`; mixing with `+` gives a type error.
- Top-level `;;` is only for the REPL; in files use `let () = ...` and `;` to sequence.
- Partial application surprises: a missing argument yields a function, not an error, until types clash later.

## Done when
- [ ] `dune build` has no warnings with the default dev profile.
- [ ] `dune test` passes.
- [ ] Public modules have `.mli` files and `dune fmt` is clean.
