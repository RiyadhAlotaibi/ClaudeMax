---
id: qa-unit-junit5
title: Unit Testing with JUnit 5
category: quality
tags: [java, kotlin, junit5, mockito]
summary: Test Java and Kotlin code with JUnit 5 Jupiter, AssertJ, parameterized tests and Mockito, run by Gradle or Maven.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Unit Testing with JUnit 5

**Use when:** Writing tests for Java, Kotlin or Spring Boot projects.

## Quick start
```kotlin
// build.gradle.kts
dependencies {
  testImplementation(platform("org.junit:junit-bom:5.11.3"))
  testImplementation("org.junit.jupiter:junit-jupiter")
  testImplementation("org.assertj:assertj-core:3.26.3")
  testImplementation("org.mockito:mockito-junit-jupiter:5.14.2")
  testRuntimeOnly("org.junit.platform:junit-platform-launcher")
}
tasks.test { useJUnitPlatform() }
```
```java
class PriceTest {
  @ParameterizedTest
  @CsvSource({"100.00,115.00", "9.99,11.49"})
  void addsVat(BigDecimal net, BigDecimal gross) {
    assertThat(Price.withVat(net)).isEqualByComparingTo(gross);
  }
  @Test void rejectsNegative() {
    assertThatThrownBy(() -> Price.withVat(new BigDecimal("-1"))).isInstanceOf(IllegalArgumentException.class);
  }
}
```

## Core moves
- Run: `./gradlew test` or `mvn test`; single test: `./gradlew test --tests PriceTest`.
- Use AssertJ fluent assertions for readable failures (`assertThat(list).extracting(Order::id).containsExactly(1, 2)`).
- `@ParameterizedTest` with `@CsvSource`, `@ValueSource`, `@MethodSource` for table-driven tests.
- Mockito with `@ExtendWith(MockitoExtension.class)`, `@Mock`, `@InjectMocks`; strict stubs flag unused stubbing.
- `@Nested` classes group scenarios; `@DisplayName` gives readable reports.
- Inject a `java.time.Clock` instead of calling `Instant.now()` so time is testable.
- Spring: prefer plain unit tests; use `@WebMvcTest` or `@DataJpaTest` slices before full `@SpringBootTest`.

## Pitfalls
- Comparing `BigDecimal` with `equals` (scale matters); use `isEqualByComparingTo`.
- Mixing JUnit 4 and 5 annotations; `org.junit.Test` silently does not run on the Jupiter engine without vintage.
- `@SpringBootTest` everywhere makes the suite minutes long.
- Mocking value objects and types you do not own.

## Done when
- [ ] `./gradlew test` passes and reports show all tests ran on the Jupiter engine.
- [ ] Domain logic is tested without Spring context.
- [ ] Time and randomness are injected.
- [ ] No JUnit 4 imports remain unless intended.
