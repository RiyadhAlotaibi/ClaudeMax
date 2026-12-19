---
id: lang-lua
title: Lua
category: languages
tags: [lua, luajit, scripting, embedding, neovim, luarocks]
summary: Write correct Lua 5.4 and LuaJIT scripts for embedding, Neovim configs and game modding with tables, metatables and pcall.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Lua

**Use when:** scripting an app that embeds Lua (Neovim, Redis, Nginx/OpenResty, LOVE, game mods), or writing a small standalone Lua tool. For Roblox see `lang-luau`.

## Quick start
```bash
# (ask first) install
winget install DEVCOM.Lua        # Windows
brew install lua luarocks        # macOS
lua -v
lua main.lua
luarocks install busted --local  # (ask first) test framework
busted spec/
luac -p main.lua                 # syntax check only
```

## Snippet
```lua
-- stack.lua: a small class with metatables
local Stack = {}
Stack.__index = Stack

function Stack.new() return setmetatable({ items = {}, n = 0 }, Stack) end

function Stack:push(v) self.n = self.n + 1; self.items[self.n] = v end

function Stack:pop()
  if self.n == 0 then return nil, "empty" end
  local v = self.items[self.n]
  self.items[self.n] = nil
  self.n = self.n - 1
  return v
end

local s = Stack.new()
s:push("a"); s:push("b")
print(s:pop(), s:pop(), s:pop())   --> b  a  nil

local ok, err = pcall(function() error({ code = 42 }) end)
print(ok, err.code)                 --> false  42
return Stack
```

## Core moves
- Declare everything `local`; globals are slow and leak between modules.
- Tables are the only structure: arrays start at index 1, use `ipairs` for sequences and `pairs` for maps.
- Methods use `:` (passes `self`); define with `function T:m()` and call with `obj:m()`.
- Modules `return` a table; load with `local m = require("m")`.
- Errors: `error(value, level)`, catch with `pcall` or `xpcall(f, debug.traceback)`.
- Build strings with `table.concat(parts)` in loops, not repeated `..`.
- Lua 5.4: integer division `//`, bitwise ops `&`, `|`, `<close>` variables; LuaJIT is 5.1 plus extensions and lacks these.

## Pitfalls
- `#t` on a table with holes (`nil` in the middle) is undefined; track length yourself.
- Not-equal is `~=`, and only `nil` and `false` are falsy (`0` and `""` are true).
- Lua patterns are not regex: no `|`, escape with `%` (`%.` for a dot).
- Calling `obj.method()` instead of `obj:method()` passes no `self`.
- Code written for 5.4 may fail on LuaJIT (Neovim, OpenResty); check the host version.

## Done when
- [ ] `luac -p` passes on every file and `busted` is green.
- [ ] No accidental globals (`luacheck .` clean).
- [ ] Works on the host's Lua version (5.1/JIT or 5.4).
- [ ] Errors are caught with `pcall` at the boundary and reported clearly.
