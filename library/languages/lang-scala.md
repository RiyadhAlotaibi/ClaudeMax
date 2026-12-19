---
id: lang-scala
title: Scala
category: languages
tags: [scala, scala3, jvm, sbt, scala-cli, functional, spark]
summary: Write Scala 3 with scala-cli or sbt, case classes, enums, given/using, for-comprehensions and munit tests, on the JVM or Spark.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Scala

**Use when:** building Spark data jobs, typed functional backends (ZIO, Cats Effect, http4s),
or JVM services that benefit from a strong type system.

## Quick start
```bash
winget install VirtusLab.ScalaCLI                      # (ask first)  or: cs setup (Coursier)
scala-cli run Shop.scala
scala-cli test .
sbt new scala/scala3.g8 && sbt run && sbt test          # for multi-module projects
```
```scala
//> using scala 3.5
//> using test.dep org.scalameta::munit::1.0.0

case class Product(name: String, price: BigDecimal)

enum Status:
  case InStock, SoldOut

def label(s: Status): String = s match
  case Status.InStock => "available"
  case Status.SoldOut => "sold out"

@main def shop(): Unit =
  val items = List(Product("Oud", 250), Product("Musk", 90), Product("Amber", 140))
  val pricey = for p <- items if p.price > 100 yield p.name
  println(pricey.mkString(", "))
  println(label(Status.SoldOut))
```

## Core moves
- Immutable `case class` and `List`/`Vector`/`Map` by default; `copy` to update.
- Scala 3 `enum` and sealed traits with exhaustive `match`.
- `Option`, `Either[Error, A]` and `Try` instead of null and thrown exceptions in domain code.
- `given`/`using` replace Scala 2 implicits; keep them close to the type they serve.
- For-comprehensions over `Option`, `Either`, `Future` or effect types for sequential logic.
- Spark jobs: Scala 2.13 or the Spark-supported version; build a fat jar with `sbt-assembly`.
- Tests with munit or ScalaTest; format with `scalafmt`, lint with `scalafix`.

## Pitfalls
- Mixing Scala 2.13 and 3 library binaries without the cross-version suffix (`_3` vs `_2.13`).
- `Future` starts running immediately; use an effect type (IO, ZIO) for lazy, retryable work.
- Overusing operators and implicit conversions makes code unreadable to the team.
- Long sbt cold starts; keep an sbt shell or use `scala-cli` for small tools.

## Done when
- [ ] `sbt test` or `scala-cli test .` passes.
- [ ] `scalafmt --check` is clean.
- [ ] No `null` or `.get` on `Option` in domain code.
