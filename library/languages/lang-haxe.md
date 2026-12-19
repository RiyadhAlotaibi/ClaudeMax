---
id: lang-haxe
title: Haxe
category: languages
tags: [haxe, cross-platform, gamedev, heaps, openfl, transpiler]
summary: Write Haxe once and compile to JavaScript, HashLink, C++, JVM or Python, with enums, abstracts, macros and hxml builds.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Haxe

**Use when:** building cross-platform games (Heaps, OpenFL, HaxeFlixel), sharing logic between
a JS frontend and a native backend, or maintaining an existing Haxe codebase.

## Quick start
```bash
winget install HaxeFoundation.Haxe          # (ask first)
haxe --main Main --interp                   # run instantly with the eval target
haxe --main Main --js bin/main.js && node bin/main.js
haxe --main Main --hl bin/main.hl && hl bin/main.hl
haxelib install utest                       # (ask first)
```
```haxe
// Main.hx
enum Payment {
  Mada(last4:String);
  Card(brand:String);
  Cash;
}

abstract Halalas(Int) from Int to Int {
  public inline function toSar():String return Std.string(this / 100) + " SAR";
}

typedef Product = { name:String, price:Halalas };

class Main {
  static function describe(p:Payment):String {
    return switch p {
      case Mada(l): 'mada ****$l';
      case Card(b): '$b card';
      case Cash: "cash";
    }
  }
  static function main() {
    var items:Array<Product> = [{name: "Oud", price: 25000}, {name: "Musk", price: 9000}];
    for (p in items.filter(p -> (p.price:Int) > 10000)) trace('${p.name} ${p.price.toSar()}');
    trace(describe(Mada("4242")));
  }
}
```

## Core moves
- Keep build flags in a `build.hxml` per target and run `haxe build.hxml`.
- `enum` with parameters plus exhaustive `switch` for state; the compiler checks every case.
- `abstract` types wrap a runtime type with zero cost (units, IDs, money).
- `@:nullSafety(Strict)` on classes to get compile-time null checks.
- Conditional compilation: `#if js ... #elseif cpp ... #end` for target-specific code.
- Macros (`macro function`) generate code at compile time; use sparingly.
- Pin library versions with lix or haxelib `--global`-free local repos (`haxelib newrepo`).

## Pitfalls
- `Int` behaves differently per target (32-bit wrap on C++, float-based on JS); test on every target you ship.
- `Dynamic` and untyped anonymous structures turn off type checking; type them.
- String interpolation only works in single quotes (`'$name'`), not double quotes.
- Reflection-heavy code breaks under dead code elimination (`-dce full`); add `@:keep`.

## Done when
- [ ] Builds clean for every target listed in the README.
- [ ] utest suite passes on at least the eval and one shipping target.
- [ ] Library versions pinned.
