---
id: lang-erlang
title: Erlang
category: languages
tags: [erlang, otp, beam, concurrency, fault-tolerance, rebar3]
summary: Build fault-tolerant Erlang/OTP systems with rebar3, gen_server, supervisors, pattern matching, EUnit, Common Test and Dialyzer.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Erlang

**Use when:** building telecom-grade, highly concurrent, always-on services (messaging, queues,
real-time systems) or maintaining OTP applications like RabbitMQ or ejabberd.

## Quick start
```bash
winget install Erlang.ErlangOTP             # (ask first)  plus rebar3 from rebar3.org
rebar3 new app shop && cd shop
rebar3 compile && rebar3 shell
rebar3 eunit && rebar3 ct && rebar3 dialyzer
rebar3 as prod release
```
```erlang
-module(cart).
-behaviour(gen_server).
-export([start_link/0, add/2, total/0]).
-export([init/1, handle_call/3, handle_cast/2]).

start_link() -> gen_server:start_link({local, ?MODULE}, ?MODULE, #{}, []).

add(Name, Price) when is_binary(Name), Price > 0 ->
    gen_server:cast(?MODULE, {add, Name, Price}).

total() -> gen_server:call(?MODULE, total).

init(State) -> {ok, State}.

handle_call(total, _From, Items) ->
    {reply, lists:sum(maps:values(Items)), Items}.

handle_cast({add, Name, Price}, Items) ->
    {noreply, Items#{Name => Price}}.
```

## Core moves
- Processes are cheap (millions per node); one process per connection, session or job.
- "Let it crash": keep workers simple, put them under a supervisor with `one_for_one` or `rest_for_one`.
- Use OTP behaviours (`gen_server`, `gen_statem`, `supervisor`) instead of raw `spawn` and `receive`.
- Strings as binaries (`<<"Oud">>`) for performance; lists of chars only for small text.
- Pattern match in function heads with guards (`when is_integer(X), X > 0`).
- Observe live systems with `observer:start()` and `recon` in production.
- Static typing help: `-spec` annotations plus `rebar3 dialyzer`.

## Pitfalls
- Atoms are never garbage collected; never call `list_to_atom/1` on user input (use `list_to_existing_atom/1`).
- Unbounded mailboxes grow until the node dies; apply backpressure or use `call` instead of `cast`.
- `gen_server:call` default timeout is 5000 ms; long work blocks the server, offload it.
- Hot code loading without `code_change/3` handling corrupts state.

## Done when
- [ ] `rebar3 eunit`, `rebar3 ct` and `rebar3 dialyzer` pass.
- [ ] Every long-lived process runs under a supervisor.
- [ ] A production release builds with `rebar3 as prod release`.
