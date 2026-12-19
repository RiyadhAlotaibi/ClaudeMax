---
id: app-kotlin-multiplatform
title: Kotlin Multiplatform
category: apps
tags: [kmp, kotlin, compose-multiplatform, ktor, sqldelight]
summary: Share business logic, networking and storage across Android and iOS with Kotlin Multiplatform, and optionally the UI with Compose Multiplatform.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Kotlin Multiplatform

**Use when:** you want native UIs (or shared Compose UI) while writing networking, models, validation and caching once for Android and iOS.

## Quick start
Generate a project at kmp.jetbrains.com (Android + iOS, shared UI optional) and open it in Android Studio or Fleet.
```kotlin
// shared/build.gradle.kts
kotlin {
    androidTarget()
    listOf(iosArm64(), iosSimulatorArm64()).forEach { it.binaries.framework { baseName = "Shared"; isStatic = true } }
    sourceSets {
        commonMain.dependencies {
            implementation("io.ktor:ktor-client-core:3.0.3")
            implementation("io.ktor:ktor-client-content-negotiation:3.0.3")
            implementation("io.ktor:ktor-serialization-kotlinx-json:3.0.3")
            implementation("org.jetbrains.kotlinx:kotlinx-coroutines-core:1.9.0")
        }
        androidMain.dependencies { implementation("io.ktor:ktor-client-okhttp:3.0.3") }
        iosMain.dependencies { implementation("io.ktor:ktor-client-darwin:3.0.3") }
    }
}
```
```kotlin
// shared/src/commonMain/kotlin/ProductApi.kt
@Serializable data class Product(val id: String, val name: String, val priceHalalas: Long)

class ProductApi(private val client: HttpClient = HttpClient { install(ContentNegotiation) { json(Json { ignoreUnknownKeys = true }) } }) {
    suspend fun products(): List<Product> = client.get("https://api.example.sa/v1/products").body()
}

// expect/actual for platform specifics
expect fun platformName(): String
// androidMain: actual fun platformName() = "Android ${android.os.Build.VERSION.SDK_INT}"
// iosMain:     actual fun platformName() = UIDevice.currentDevice.systemName() + " " + UIDevice.currentDevice.systemVersion
```
```swift
// iOS (Swift) calling shared Kotlin suspend functions (exposed as async via SKIE or completion handlers)
let products = try await ProductApi().products()
```
```bash
./gradlew :shared:allTests
./gradlew :shared:assembleSharedXCFramework   # when using the XCFramework task
```

## Core moves
- Share the boring, risky parts first: models, API client, validation, pricing rules, caching. Keep UI native until the team is ready.
- Ktor client with per-platform engines; kotlinx.serialization for JSON; SQLDelight or Room KMP for local DB; Koin for DI.
- `expect`/`actual` only for thin platform APIs (keychain, UUID, locale); push everything else to `commonMain`.
- Use SKIE (Touchlab) to expose Kotlin `suspend` and `Flow` as Swift `async` and `AsyncSequence`.
- Compose Multiplatform lets you share UI too; Arabic RTL works through `LocalLayoutDirection`.
- Distribute the iOS framework via direct Xcode integration, CocoaPods or SPM (KMMBridge).

## Pitfalls
- Exposing complex Kotlin generics and sealed classes to Swift gives awkward APIs; design a simple facade for iOS.
- iOS build times grow fast; build only `iosSimulatorArm64` during development.
- Kotlin exceptions thrown into Swift crash unless functions are annotated `@Throws(Exception::class)`.

## Done when
- [ ] `commonTest` covers the shared logic and runs on JVM and iOS simulator.
- [ ] Both apps consume the same API client and models.
- [ ] Swift code calls shared code with async/await cleanly.
- [ ] CI builds Android and the iOS framework.
