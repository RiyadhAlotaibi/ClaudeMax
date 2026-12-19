---
id: lang-java
title: Java
category: languages
tags: [java, jvm, maven, gradle, spring, junit, records]
summary: Write modern Java 21+ with records, sealed types, pattern matching, virtual threads, Maven or Gradle and JUnit 5.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Java

**Use when:** building Spring Boot services, Android libraries, enterprise systems, or any JVM
tool that needs long-term stability and a huge library ecosystem.

## Quick start
```bash
winget install EclipseAdoptium.Temurin.21.JDK          # (ask first)
java Hello.java                                        # single-file run, no build tool
mvn archetype:generate -DgroupId=sa.shop -DartifactId=shop -DinteractiveMode=false
mvn -q test && mvn -q package && java -jar target/shop-1.0-SNAPSHOT.jar
```
```java
import java.util.List;
import java.util.concurrent.Executors;

public class Hello {
    record Product(String name, double price) {}

    sealed interface Payment permits Mada, Card {}
    record Mada(String last4) implements Payment {}
    record Card(String brand) implements Payment {}

    static String describe(Payment p) {
        return switch (p) {
            case Mada m -> "mada ****" + m.last4();
            case Card c -> c.brand() + " card";
        };
    }

    public static void main(String[] args) throws Exception {
        var items = List.of(new Product("Oud", 250), new Product("Musk", 90));
        items.stream().filter(p -> p.price() > 100).forEach(System.out::println);
        System.out.println(describe(new Mada("4242")));
        try (var exec = Executors.newVirtualThreadPerTaskExecutor()) {
            var f = exec.submit(() -> Thread.currentThread().isVirtual());
            System.out.println("virtual: " + f.get());
        }
    }
}
```

## Core moves
- Records for DTOs, sealed interfaces plus pattern-matching `switch` for closed hierarchies.
- `var` for obvious local types; keep explicit types on fields and public APIs.
- Virtual threads (Java 21) for blocking I/O at scale; no reactive rewrite needed.
- `Optional` only as a return type, never as a field or parameter.
- `try-with-resources` for every stream, connection and executor.
- JUnit 5 with `@ParameterizedTest`, AssertJ for readable asserts, Testcontainers for real DBs.
- Pin the toolchain: `maven.compiler.release=21` or Gradle `java { toolchain { languageVersion = JavaLanguageVersion.of(21) } }`.

## Pitfalls
- `==` on strings or boxed `Integer` compares references; use `.equals`.
- Mutable static state shared across threads; prefer immutable records and `ConcurrentHashMap`.
- Catching `Exception` and logging nothing; at least log with context and rethrow or handle.
- `double` for money; use `BigDecimal` with `RoundingMode.HALF_UP`.
- Pinning virtual threads inside `synchronized` blocks around I/O (before Java 24); use `ReentrantLock`.

## Done when
- [ ] `mvn verify` or `./gradlew check` passes.
- [ ] Java release level pinned in the build file.
- [ ] No raw types or unchecked warnings left.
