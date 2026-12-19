---
id: api-phoenix
title: Phoenix (Elixir)
category: backend
tags: [phoenix, elixir, ecto, channels, liveview]
summary: Build fault-tolerant Elixir backends with Phoenix JSON APIs, Ecto changesets, Channels and PubSub for realtime, and Oban jobs.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Phoenix (Elixir)

**Use when:** you need massive concurrent connections (chat, live dashboards, notifications) with soft-realtime guarantees on modest hardware.

## Quick start
```bash
mix archive.install hex phx_new   # (ask first)
mix phx.new shop_api --no-html --no-assets --database postgres && cd shop_api
mix phx.gen.json Orders Order orders status:string total_halalas:integer customer_id:references:users
mix ecto.create && mix ecto.migrate && mix phx.server
```
```elixir
# lib/shop_api/orders/order.ex
def changeset(order, attrs) do
  order
  |> cast(attrs, [:status, :total_halalas])
  |> validate_required([:total_halalas])
  |> validate_number(:total_halalas, greater_than: 0)
  |> validate_inclusion(:status, ~w(pending paid shipped cancelled))
end

# lib/shop_api/orders.ex, the context is the public API of the domain
def list_orders_for(customer_id) do
  from(o in Order, where: o.customer_id == ^customer_id, order_by: [desc: o.inserted_at], limit: 20) |> Repo.all()
end
def mark_paid(%Order{} = order) do
  with {:ok, order} <- order |> Order.changeset(%{status: "paid"}) |> Repo.update() do
    Phoenix.PubSub.broadcast(ShopApi.PubSub, "orders:#{order.customer_id}", {:order_paid, order})
    {:ok, order}
  end
end

# lib/shop_api_web/router.ex
pipeline :api do
  plug :accepts, ["json"]
  plug ShopApiWeb.Auth          # assigns current_user or halts with 401
end
scope "/v1", ShopApiWeb do
  pipe_through :api
  resources "/orders", OrderController, only: [:index, :show, :create]
end
```
```elixir
# realtime: lib/shop_api_web/channels/order_channel.ex
def join("orders:" <> customer_id, _params, socket) do
  if socket.assigns.user_id == customer_id do
    Phoenix.PubSub.subscribe(ShopApi.PubSub, "orders:#{customer_id}")
    {:ok, socket}
  else
    {:error, %{reason: "unauthorized"}}
  end
end
def handle_info({:order_paid, order}, socket) do
  push(socket, "order_paid", %{id: order.id}); {:noreply, socket}
end
```

## Core moves
- Contexts (`Orders`, `Accounts`) are the only modules controllers call; Ecto schemas stay inside them.
- Changesets validate and cast; never `Repo.insert` raw params.
- Channels and PubSub scale across nodes with `dns_cluster` or `libcluster`.
- Background jobs with Oban (Postgres-backed, unique jobs, cron): `%{order_id: id} |> ShopApi.Workers.Receipt.new() |> Oban.insert()`.
- Supervisors restart crashed processes; let it crash instead of defensive try/rescue everywhere.
- Releases: `MIX_ENV=prod mix release` and `mix phx.gen.release --docker` for a Dockerfile.
- Test with `ExUnit` and `Ecto.Adapters.SQL.Sandbox` for concurrent DB tests.

## Pitfalls
- Atoms from user input (`String.to_atom/1`) exhaust the atom table; use `String.to_existing_atom/1` or strings.
- Large state in a single GenServer becomes a bottleneck; shard or use ETS.
- Forgetting authorization on channel `join` exposes other users' topics.

## Done when
- [ ] `mix test` passes with the SQL sandbox.
- [ ] Channel joins are authorized per topic.
- [ ] Jobs run through Oban with retries and uniqueness.
- [ ] A release builds and boots with runtime config from env vars.
