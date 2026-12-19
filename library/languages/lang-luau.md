---
id: lang-luau
title: Luau (Roblox)
category: languages
tags: [luau, roblox, game-dev, rojo, typed-lua, multiplayer]
summary: Build Roblox games in typed Luau with Rojo, server-authoritative remotes, safe DataStores and leak-free connections.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Luau (Roblox)

**Use when:** scripting a Roblox experience (server Scripts, LocalScripts, ModuleScripts) or writing Luau outside Studio with Rojo.

## Quick start
```bash
# (ask first) install the toolchain manager and tools
cargo install rokit        # or download Rokit from GitHub releases
rokit add rojo-rbx/rojo && rokit add Kampfkarren/selene && rokit add JohnnyMorganz/StyLua
rojo init game && cd game
rojo serve                 # then connect from the Rojo Studio plugin
selene src && stylua src
```

## Snippet
```lua
--!strict
-- ServerScriptService/Shop.server.luau
local Players = game:GetService("Players")
local ReplicatedStorage = game:GetService("ReplicatedStorage")
local DataStoreService = game:GetService("DataStoreService")

local store = DataStoreService:GetDataStore("Coins_v1")
local buy = ReplicatedStorage:WaitForChild("BuyItem") :: RemoteFunction
local PRICES: { [string]: number } = { Sword = 100, Shield = 60 }

buy.OnServerInvoke = function(player: Player, itemId: unknown): boolean
  if typeof(itemId) ~= "string" or PRICES[itemId] == nil then return false end
  local coins = player:GetAttribute("Coins") :: number? or 0
  local price = PRICES[itemId]
  if coins < price then return false end
  player:SetAttribute("Coins", coins - price)
  return true
end

Players.PlayerRemoving:Connect(function(player)
  local ok, err = pcall(function()
    store:UpdateAsync(tostring(player.UserId), function()
      return player:GetAttribute("Coins")
    end)
  end)
  if not ok then warn("save failed", player.UserId, err) end
end)
```

## Core moves
- Put `--!strict` at the top and annotate function parameters; Studio and luau-lsp check them.
- Use `task.wait`, `task.spawn`, `task.delay`; the old `wait`, `spawn`, `delay` are deprecated.
- Server owns truth: validate every `RemoteEvent` and `RemoteFunction` argument type and range on the server.
- Wrap every DataStore call in `pcall` and use `UpdateAsync` over `SetAsync`; also save in `game:BindToClose`.
- Share code through ModuleScripts in `ReplicatedStorage`; keep secrets in `ServerScriptService` or `ServerStorage`.
- Store `RBXScriptConnection` handles and `:Disconnect()` them, or use a Janitor/Trove helper.

## Pitfalls
- Trusting client values (price, damage, position) lets exploiters cheat; recompute on the server.
- Yielding inside `OnServerInvoke` for long periods stalls the client call.
- DataStore request budgets are limited; batch saves and never save every frame.
- Connections to destroyed objects' signals and `RunService.Heartbeat` leak memory if never disconnected.

## Done when
- [ ] `selene src` has no errors and `stylua --check src` passes.
- [ ] Every remote handler validates types and permissions server-side.
- [ ] Data saves on leave and on shutdown, with retries logged on failure.
- [ ] Tested in Studio with 2+ simulated players (Test tab, Local Server).
