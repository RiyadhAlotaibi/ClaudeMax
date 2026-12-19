---
id: lang-smalltalk-pharo
title: Smalltalk (Pharo)
category: languages
tags: [smalltalk, pharo, oop, live-programming, iceberg, sunit]
summary: Develop in Pharo Smalltalk's live image with message syntax, classes, collections, SUnit tests, Iceberg git and Metacello baselines.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Smalltalk (Pharo)

**Use when:** learning pure object-oriented design, building tools with live debugging, using
Seaside web apps or Roassal visualizations, or maintaining Pharo/Squeak code.

## Quick start
- Install Pharo Launcher from pharo.org (ask first), create an image from the latest stable Pharo template.
- Open a Playground (`Ctrl+O W`), select code and "Do it" (`Ctrl+D`) or "Print it" (`Ctrl+P`).
- Clone a repo with Iceberg (Tools menu) so classes are saved as Tonel files in git.

```smalltalk
"Class definition (Pharo 12 fluid syntax)"
Object << #Product
    slots: { #name . #price };
    package: 'Shop-Core'.

"Methods, written in the System Browser"
Product class >> name: aString price: aNumber
    ^ self new setName: aString price: aNumber

Product >> setName: aString price: aNumber
    name := aString.
    price := aNumber

Product >> price
    ^ price

Product >> printOn: aStream
    aStream nextPutAll: name; nextPutAll: ' '; print: price; nextPutAll: ' SAR'

"Playground"
| items |
items := { Product name: 'Oud' price: 250. Product name: 'Musk' price: 90 }.
(items select: [ :p | p price > 100 ]) inspect.
(items inject: 0 into: [ :sum :p | sum + p price ]) printString.
```

## Core moves
- Everything is a message: unary (`x size`), binary (`a + b`), keyword (`d at: k put: v`).
- Collections: `select:`, `collect:`, `detect:ifNone:`, `inject:into:`, `do:separatedBy:`.
- Debug live: an error opens the debugger, you fix the method in place and "Proceed".
- SUnit: subclass `TestCase`, methods starting with `test`, assert with `self assert: x equals: y`.
- Save code to git with Iceberg (Tonel format); load dependencies with a `BaselineOf` (Metacello).
- Run headless in CI with smalltalkCI or `./pharo Pharo.image test "Shop-Tests"`.

## Pitfalls
- Binary messages evaluate left to right with no math precedence: `2 + 3 * 4` is `20`; use parentheses.
- Code that lives only in the image is lost if the image breaks; commit through Iceberg often.
- `=` is equality, `==` is identity; override `=` and `hash` together.
- Class definition syntax changed across Pharo versions; match examples to your image.

## Done when
- [ ] All SUnit tests are green in the Test Runner and in CI.
- [ ] Code committed via Iceberg with a working `BaselineOf`.
- [ ] A fresh image loads the project with one Metacello script.
