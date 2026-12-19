---
id: lang-nix
title: Nix
category: languages
tags: [nix, nixos, flakes, reproducible, devshell, home-manager]
summary: Write Nix expressions and flakes for reproducible dev shells, builds and NixOS or home-manager configs.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Nix

**Use when:** a project needs an exact, reproducible toolchain for every developer and CI, or you are editing NixOS, nix-darwin or home-manager configuration.

## Quick start
```bash
# (ask first) install Nix with flakes enabled (Determinate Systems installer)
curl -fsSL https://install.determinate.systems/nix | sh -s -- install
nix flake init                     # creates flake.nix
nix develop                        # enter the dev shell
nix build .#default && ./result/bin/app
nix flake check
nix flake update                   # bump inputs in flake.lock
nix fmt                            # if a formatter output is defined
```

## Snippet
```nix
{
  description = "Shop dev environment";

  inputs = {
    nixpkgs.url = "github:NixOS/nixpkgs/nixos-25.11";
    flake-utils.url = "github:numtide/flake-utils";
  };

  outputs = { self, nixpkgs, flake-utils }:
    flake-utils.lib.eachDefaultSystem (system:
      let
        pkgs = import nixpkgs { inherit system; };
      in {
        devShells.default = pkgs.mkShell {
          packages = [ pkgs.nodejs_22 pkgs.pnpm pkgs.postgresql_16 pkgs.python312 ];
          shellHook = ''
            export PGDATA=$PWD/.pg
            echo "node $(node --version), postgres $(postgres --version | cut -d' ' -f3)"
          '';
        };

        packages.default = pkgs.writeShellApplication {
          name = "app";
          runtimeInputs = [ pkgs.curl pkgs.jq ];
          text = ''curl -s https://api.github.com/repos/NixOS/nix | jq .stargazers_count'';
        };

        formatter = pkgs.nixfmt-rfc-style;
      });
}
```

## Core moves
- The language is lazy and pure: attribute sets `{ a = 1; }`, functions `x: x + 1`, `let ... in`, `inherit`.
- Pin everything through `flake.lock`; commit it and update deliberately with `nix flake update`.
- `mkShell` with `packages` for dev environments; add `direnv` plus `use flake` in `.envrc` for auto-loading.
- `writeShellApplication` builds scripts with runtime deps and runs ShellCheck on them.
- Search packages with `nix search nixpkgs ripgrep`; inspect with `nix repl` then `:lf .`.
- NixOS: edit `configuration.nix` or the flake, then `sudo nixos-rebuild switch --flake .#host` (ask first); roll back with `--rollback`.

## Pitfalls
- Flakes only see files tracked by git; `git add` new files before `nix build`.
- `with pkgs;` at the top of big files hides where names come from; prefer explicit `pkgs.x`.
- Mixing channels and flakes gives two different nixpkgs; pick flakes and drop `nix-channel` use.
- The store grows fast; `nix-collect-garbage -d` deletes old generations and cannot be undone (ask first).
- Fetchers without a hash are impure and fail in pure evaluation; use `lib.fakeHash` once, then paste the real hash.

## Done when
- [ ] `nix flake check` passes.
- [ ] `nix develop` gives the same tool versions on a second machine or CI.
- [ ] `flake.lock` is committed.
- [ ] Code formatted with `nixfmt`.
