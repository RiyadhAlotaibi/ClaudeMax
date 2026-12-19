---
id: lang-swift
title: Swift
category: languages
tags: [swift, swiftpm, ios, macos, swiftui, concurrency, codable]
summary: Build Swift 6 apps and packages with SwiftPM, async/await, Codable, strict concurrency and the Swift Testing framework.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Swift

**Use when:** building iOS, macOS, watchOS or visionOS apps, Swift server code (Vapor), or
cross-platform CLIs with SwiftPM on macOS, Linux or Windows.

## Quick start
```bash
winget install Swift.Toolchain             # (ask first)  macOS: install Xcode
swift package init --type executable --name Shop
swift build && swift run && swift test
swift build -c release
```
```swift
// Sources/Shop/Shop.swift  (not main.swift, because of @main)
import Foundation

struct Product: Codable, Sendable {
    let name: String
    let price: Decimal
}

@main
struct Shop {
    static func main() async throws {
        let json = #"[{"name":"Oud","price":250},{"name":"Musk","price":90}]"#
        let items = try JSONDecoder().decode([Product].self, from: Data(json.utf8))
        for p in items.filter({ $0.price > 100 }).sorted(by: { $0.name < $1.name }) {
            print("\(p.name): \(p.price) SAR")
        }
    }
}
```
```swift
import Testing
@Test func decodesPrice() throws {
    let p = try JSONDecoder().decode(Product.self, from: Data(#"{"name":"a","price":5}"#.utf8))
    #expect(p.price == 5)
}
```

## Core moves
- Prefer `struct` and `enum` (value types); use `class` for identity or reference sharing.
- Unwrap safely with `guard let x else { return }` or `if let`; avoid `!`.
- Swift 6 strict concurrency: data crossing tasks must be `Sendable`; UI code is `@MainActor`.
- `async let` and `TaskGroup` for parallel work; `Task.checkCancellation()` in long loops.
- `Codable` plus `JSONDecoder().keyDecodingStrategy = .convertFromSnakeCase` for APIs.
- SwiftUI state: `@State` local, `@Observable` model classes, `@Environment` for shared services.
- Lint with SwiftLint, format with `swift format` (bundled since Swift 6).

## Pitfalls
- `@main` in a file named `main.swift` is a compile error; rename the file.
- Retain cycles in closures stored on `self`: capture `[weak self]`.
- Updating UI from a background task; hop with `await MainActor.run { ... }`.
- `Double` for money; use `Decimal` and a `NumberFormatter` with the `SAR` currency code.

## Done when
- [ ] `swift build` has zero warnings under Swift 6 language mode.
- [ ] `swift test` passes.
- [ ] No force unwraps on external data.
