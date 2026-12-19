---
id: lang-zsh
title: Zsh
category: languages
tags: [zsh, shell, macos, dotfiles, completion, scripting]
summary: Configure and script Zsh properly: startup files, options, arrays, glob qualifiers, parameter flags and fast completion.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Zsh

**Use when:** editing `.zshrc` on macOS (the default shell) or Linux, writing Zsh functions and completions, or fixing a slow or broken shell startup.

## Quick start
```zsh
zsh --version
zsh -n script.zsh             # syntax check
zsh -x script.zsh             # trace execution
exec zsh                      # reload after editing ~/.zshrc
zmodload zsh/zprof            # put at top of .zshrc, run `zprof` to profile startup
```

## Snippet
```zsh
#!/usr/bin/env zsh
emulate -L zsh
setopt err_exit no_unset pipe_fail extended_glob

# newest 3 regular files in ~/Downloads (glob qualifiers: . files, om by mtime, [1,3] slice)
recent=( ~/Downloads/*(.om[1,3]N) )
print -l -- $recent

# split a string, unique values, sort
csv="mint,gold,rose,gold"
colors=( ${(u)${(s:,:)csv}} )
print -- ${(o)colors}           # gold mint rose

# arrays are 1-indexed
print -- "first: $colors[1], count: $#colors"

# lowercase/uppercase and default value
name=${1:-Riyadh}
print -- ${name:l} ${name:u}
```

## Core moves
- Startup order: `.zshenv` (every shell, keep tiny), `.zprofile` (login), `.zshrc` (interactive), `.zlogin`.
- Init completion once: `autoload -Uz compinit && compinit -C` (the `-C` skips the slow security check on cached dumps).
- Use `emulate -L zsh` at the top of functions so user options do not change behaviour.
- Glob qualifiers replace `find` for small jobs: `**/*.log(.mh-24)` means files modified in the last 24 hours.
- Parameter flags: `(s:x:)` split, `(j:x:)` join, `(u)` unique, `(o)` sort, `(f)` split lines.
- `autoload -Uz` functions from a directory in `$fpath` to keep `.zshrc` small and fast.
- Prefer a light plugin manager (antidote, zinit) or none over heavy frameworks if startup is slow.

## Pitfalls
- Unquoted variables do not word-split in Zsh, so Bash scripts that rely on splitting behave differently; run Bash scripts with `bash`.
- Arrays start at 1, not 0, unless `setopt ksh_arrays`.
- An unmatched glob is an error (`no matches found`); add the `(N)` qualifier or quote the pattern.
- Putting PATH edits in `.zshrc` duplicates entries in nested shells; use `typeset -U path`.
- `compinit` called twice (frameworks plus your own) doubles startup time.

## Done when
- [ ] `zsh -n` passes and the script runs under `emulate -L zsh`.
- [ ] `time zsh -i -c exit` is under about 200 ms.
- [ ] No duplicate PATH entries (`print -l $path`).
- [ ] Completions work after `exec zsh`.
