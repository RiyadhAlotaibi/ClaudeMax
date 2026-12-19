---
id: lang-elixir
title: Elixir
category: languages
tags: [elixir, beam, otp, phoenix, liveview, ecto, mix]
summary: Build Elixir apps and Phoenix LiveView sites with mix, pattern matching, pipes, OTP supervision, Ecto and ExUnit.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Elixir

**Use when:** building real-time web apps (Phoenix LiveView, channels), concurrent background
systems, or APIs that must stay up under load on the BEAM.

## Quick start
```bash
winget install ElixirLang.Elixir            # (ask first)  installs Erlang/OTP too
mix new shop --sup && cd shop
iex -S mix                                  # interactive shell with the project loaded
mix test && mix format --check-formatted
mix archive.install hex phx_new && mix phx.new store   # (ask first)
```
```elixir
defmodule Shop.Pricing do
  @vat 0.15

  def total(items) when is_list(items) do
    items
    |> Enum.filter(&(&1.qty > 0))
    |> Enum.map(fn %{price: p, qty: q} -> p * q end)
    |> Enum.sum()
    |> Kernel.*(1 + @vat)
    |> Float.round(2)
  end

  def checkout(cart, user) do
    with {:ok, items} <- validate(cart),
         {:ok, _} <- reserve(items, user) do
      {:ok, total(items)}
    else
      {:error, reason} -> {:error, reason}
    end
  end

  defp validate([]), do: {:error, :empty_cart}
  defp validate(items), do: {:ok, items}
  defp reserve(items, _user), do: {:ok, items}
end
```

## Core moves
- Pattern match in function heads and `case`; return `{:ok, value}` or `{:error, reason}` tuples.
- Pipe `|>` data through small pure functions; keep side effects at the edges.
- `with` chains steps that can fail without nested `case`.
- Supervision trees: `children = [{Shop.Cart, []}]` with `Supervisor.start_link(children, strategy: :one_for_one)`.
- Ecto: changesets for validation, `Repo.preload` or `join` + `preload` to avoid N+1 queries.
- Phoenix LiveView for interactive UI without writing a JS framework.
- Quality: `mix credo --strict`, `mix dialyzer` (dialyxir), ExUnit with `async: true`.

## Pitfalls
- `String.to_atom/1` on user input exhausts the atom table; use `String.to_existing_atom/1`.
- `GenServer.call` default timeout is 5 s; slow work in one GenServer becomes a bottleneck.
- `Enum` is eager; use `Stream` for large or infinite data.
- Floats for money; use the `Decimal` library or integer halalas.

## Done when
- [ ] `mix test`, `mix format --check-formatted` and `mix credo` pass.
- [ ] No N+1 queries in the main pages (check logs).
- [ ] App starts under its supervision tree with `mix release`.
