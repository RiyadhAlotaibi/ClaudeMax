---
id: lang-batch
title: Windows Batch (CMD)
category: languages
tags: [batch, cmd, windows, bat, scripting, legacy]
summary: Write and fix Windows .bat and .cmd scripts correctly: delayed expansion, errorlevel, for /f parsing, quoting and UTF-8.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Windows Batch (CMD)

**Use when:** a legacy `.bat` or `.cmd` must be maintained, a tiny launcher is needed where PowerShell is not allowed, or a build tool calls CMD. For anything bigger, prefer `lang-powershell`.

## Quick start
```bat
cmd /c build.cmd                 :: run in a fresh CMD
cmd /v:on /c build.cmd           :: force delayed expansion
echo %ERRORLEVEL%                :: exit code of the last command
where node                       :: find a tool on PATH
```

## Snippet
```bat
@echo off
setlocal EnableExtensions EnableDelayedExpansion
chcp 65001 >nul

rem %~dp0 = folder of this script, always ends with a backslash
set "ROOT=%~dp0"
set "OUT=%ROOT%dist"
if not exist "%OUT%" mkdir "%OUT%"

set /a count=0
for /f "usebackq tokens=1,2 delims=," %%A in ("%ROOT%items.csv") do (
    set /a count+=1
    echo !count!: %%A costs %%B SAR
)

call :build "%ROOT%src" || goto :fail
echo Done, processed %count% rows.
exit /b 0

:build
echo Building %~1
if not exist "%~1" exit /b 1
exit /b 0

:fail
echo Build failed with code %ERRORLEVEL% 1>&2
exit /b 1
```

## Core moves
- Start with `@echo off` and `setlocal EnableExtensions EnableDelayedExpansion` so variables do not leak.
- Inside `( ... )` blocks read changing variables with `!var!`; `%var%` is expanded once when the block is parsed.
- Assign with quotes around the whole pair: `set "NAME=value"`, which avoids trailing spaces.
- In a script file, loop variables need double percent: `%%A`; on the command line single `%A`.
- Subroutines: `call :label args`, read args with `%~1` (strips quotes), return with `exit /b <code>`.
- Branch on failure with `||` or `if errorlevel 1` (means 1 or higher).
- `%~dp0`, `%~nx1`, `%~f1` give script folder, file name, full path.

## Pitfalls
- `set NAME = x` creates a variable named `NAME ` with value ` x`; never put spaces around `=`.
- `!` in data is eaten when delayed expansion is on; toggle it off around such lines.
- Unquoted paths with spaces break `if exist`, `cd` and `copy`; always quote.
- Escape special characters `& | < > ^` with `^`, and `%` as `%%` inside scripts.
- `.cmd` files reset `ERRORLEVEL` on some built-ins differently from `.bat`; test the extension you ship.
- Commands that change the system (`reg add`, `del /s`, `sc config`) run only after the user confirms (ask first).

## Done when
- [ ] Script runs from any working directory and from a path with spaces.
- [ ] Exit code is 0 on success and non-zero on failure (`exit /b`).
- [ ] Arabic or other UTF-8 text prints correctly after `chcp 65001`.
- [ ] No variable leaks into the caller (`setlocal` present).
