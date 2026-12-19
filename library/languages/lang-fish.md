---
id: lang-fish
title: Fish
category: languages
tags: [fish, shell, interactive, functions, abbreviations, config]
summary: Configure and script the Fish shell with its own syntax: set scopes, functions files, abbr, string builtin and status checks.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Fish

**Use when:** the user's interactive shell is Fish and you need config, functions, completions or small scripts. Fish is not POSIX, so Bash snippets need translating.

## Quick start
```fish
fish --version
fish -n script.fish                      # syntax check
fish_indent -w script.fish               # format in place
funced mkcd; funcsave mkcd               # edit and save a function
fish_add_path ~/.local/bin               # persistent PATH entry, no duplicates
```
Config lives in `~/.config/fish/config.fish`; functions in `~/.config/fish/functions/<name>.fish`; completions in `~/.config/fish/completions/`.

## Snippet
```fish
# ~/.config/fish/functions/backup.fish
function backup --description 'Copy a file to name.bak-YYYYmmdd' --argument-names file
    if not test -f "$file"
        echo "backup: no such file: $file" >&2
        return 1
    end
    set -l stamp (date +%Y%m%d)
    cp -- $file "$file.bak-$stamp"
    and echo "saved $file.bak-$stamp"
end

# config.fish
if status is-interactive
    abbr -a gs git status
    abbr -a gp git push
    set -gx EDITOR nvim
end

set -l colors gold mint rose
for c in $colors
    echo (string upper $c)
end
echo (count $colors)            # 3
```

## Core moves
- Variables: `set name value`; scope flags `-l` local, `-g` global, `-U` universal, `-x` exported.
- Every variable is a list; `$list[1]` is the first item, `$list[-1]` the last.
- Command substitution is `(cmd)` or `$(cmd)` (Fish 3.4+); there is no backtick form.
- Chain with `and` / `or` or `&&` / `||` (3.0+); check the last exit code with `$status`.
- Use the `string` builtin (`string split`, `string replace -r`, `string match -q`) instead of sed for small jobs.
- `abbr` expands in place so history shows the real command; prefer it over aliases.
- Run a POSIX script with `bash script.sh`; do not `source` Bash files in Fish.

## Pitfalls
- `export VAR=1` works, but `VAR=1` alone is a syntax error; use `set -x VAR 1` or `env VAR=1 cmd`.
- No heredocs; use `printf '%s\n' ... | cmd` or a temp file.
- Word splitting never happens on variables, so `set args "a b"` stays one argument.
- Universal variables (`-U`) persist across sessions and can surprise; use `-g` in config.fish.

## Done when
- [ ] `fish -n` passes on every changed file and `fish_indent --check` is clean.
- [ ] New functions live in their own files under `functions/` and autoload.
- [ ] A new terminal starts without errors.
- [ ] PATH set via `fish_add_path`, no duplicates in `$PATH`.
