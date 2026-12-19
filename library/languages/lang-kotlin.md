---
id: lang-kotlin
title: Kotlin
category: languages
tags: [kotlin, jvm, android, coroutines, gradle, multiplatform]
summary: Build Kotlin apps for JVM, Android and Multiplatform with Gradle, null safety, data classes, coroutines and kotlin.test.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Kotlin

**Use when:** building Android apps, Ktor or Spring Boot backends, Kotlin Multiplatform shared
logic, or modernizing a Java codebase file by file.

## Quick start
```bash
winget install JetBrains.IntelliJIDEA.Community        # (ask first)  includes Kotlin and Gradle support
gradle init --type kotlin-application --dsl kotlin     # (ask first)
./gradlew run && ./gradlew test && ./gradlew build
```
```kotlin
import kotlinx.coroutines.*

data class Product(val name: String, val price: Double)

suspend fun fetchStock(name: String): Int { delay(100); return name.length }

fun main() = runBlocking {
    val items = listOf(Product("Oud", 250.0), Product("Musk", 90.0), Product("Amber", 140.0))
    val pricey = items.filter { it.price > 100 }.sortedBy { it.price }
    val stocks = pricey.map { async { it.name to fetchStock(it.name) } }.awaitAll()
    stocks.forEach { (name, qty) -> println("%-8s %3d".format(name, qty)) }
    val maybe: Product? = items.find { it.name == "Saffron" }
    println(maybe?.price ?: "not found")
}
```

## Core moves
- Null safety: `T?` types, `?.`, `?:` and `let`; never `!!` on external data.
- `data class` for values (auto `equals`, `copy`), `sealed interface` plus `when` for exhaustive states.
- Coroutines: `kotlinx-coroutines-core`, structured concurrency with `coroutineScope`, `Dispatchers.IO` for blocking I/O.
- `Flow` for streams; collect in Android with `repeatOnLifecycle(Lifecycle.State.STARTED)`.
- Extension functions to add helpers without inheritance: `fun Double.sar() = "%.2f SAR".format(this)`.
- Gradle Kotlin DSL with a version catalog (`gradle/libs.versions.toml`).
- Tests: `kotlin("test")` + JUnit 5, `kotlinx-coroutines-test` with `runTest`.
- Lint and format with `ktlint` or detekt.

## Pitfalls
- `GlobalScope.launch` leaks work; launch inside `viewModelScope`, `lifecycleScope` or your own scope.
- `runBlocking` on the Android main thread freezes the UI.
- Platform types from Java (`String!`) can be null at runtime; annotate Java with `@Nullable`.
- `==` is structural equality, `===` is identity; mixing them up hides bugs.

## Done when
- [ ] `./gradlew build` passes with tests and ktlint.
- [ ] No `!!` on network, DB or user input.
- [ ] All coroutines run in a scoped, cancellable context.
