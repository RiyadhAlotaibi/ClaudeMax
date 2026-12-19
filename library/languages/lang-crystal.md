---
id: lang-crystal
title: Crystal
category: languages
tags: [crystal, ruby-like, compiled, fibers, shards, web]
summary: Write Ruby-like Crystal that compiles to fast native code, with static type inference, fibers and channels, shards and crystal spec.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Crystal

**Use when:** a Ruby developer needs native speed and static types for a CLI, web service
(Kemal, Lucky) or data tool, without learning a very different syntax.

## Quick start
```bash
curl -fsSL https://crystal-lang.org/install.sh | sudo bash    # (ask first)  macOS: brew install crystal
crystal init app shop && cd shop
crystal run src/shop.cr
crystal spec
crystal build src/shop.cr --release --no-debug -o bin/shop
shards install                                              # (ask first) installs shard.yml deps
```
```crystal
record Product, name : String, price : Float64

items = [Product.new("Oud", 250.0), Product.new("Musk", 90.0), Product.new("Amber", 140.0)]

items.select { |p| p.price > 100 }.sort_by(&.price).each do |p|
  puts "#{p.name.ljust(8)} #{p.price.format(decimal_places: 2)} SAR"
end

def find(name : String, items : Array(Product)) : Product?
  items.find { |p| p.name == name }
end

if p = find("Saffron", items)
  puts p.price
else
  puts "not found"
end

ch = Channel(Int32).new
spawn { ch.send(items.size) }
puts ch.receive
```

## Core moves
- Types are inferred, but annotate method signatures for readable errors and faster compiles.
- `T?` means `T | Nil`; narrow with `if x = expr` or `x.try &.method`.
- `record` for small immutable structs; `struct` is a value type, `class` a reference type.
- Concurrency with `spawn` fibers and `Channel`; multithreading needs `-Dpreview_mt` (still a preview).
- C bindings with `lib LibC; fun strlen(s : UInt8*) : LibC::SizeT; end` and no glue code.
- Specs: `describe`/`it` with `should eq` in `spec/*_spec.cr`.
- Format with `crystal tool format`; lint with Ameba.

## Pitfalls
- `.not_nil!` raises at runtime; prefer narrowing with `if`.
- Release builds are slow to compile on large projects; iterate with plain `crystal run`.
- Windows support is newer than Linux/macOS; test shards there before promising it.
- Instance variables must have a type the compiler can infer in `initialize`, or annotate them.

## Done when
- [ ] `crystal spec` passes and `crystal tool format --check` is clean.
- [ ] Release binary built and run on the target OS.
- [ ] `shard.lock` committed.
