---
id: app-swiftui
title: SwiftUI
category: apps
tags: [swiftui, ios, swift, observation, swiftdata]
summary: Build native iOS, iPadOS and macOS apps with SwiftUI, the Observation framework, async networking, SwiftData and Arabic localization.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# SwiftUI

**Use when:** you want the best native Apple experience, widgets, Live Activities, Apple Pay and deep OS integration.

## Quick start
Xcode, File, New Project, App, Interface SwiftUI, Storage SwiftData. Minimum iOS 17 for `@Observable`.
```swift
import SwiftUI
import Observation

struct Product: Codable, Identifiable, Hashable { let id: String; let name: String; let priceHalalas: Int; let image: URL }

@Observable final class CatalogModel {
    var products: [Product] = []
    var error: String?
    func load() async {
        do {
            let (data, resp) = try await URLSession.shared.data(from: URL(string: "https://api.example.sa/v1/products")!)
            guard (resp as? HTTPURLResponse)?.statusCode == 200 else { throw URLError(.badServerResponse) }
            products = try JSONDecoder().decode([Product].self, from: data)
        } catch { self.error = error.localizedDescription }
    }
}

struct CatalogView: View {
    @State private var model = CatalogModel()
    var body: some View {
        NavigationStack {
            List(model.products) { p in
                NavigationLink(value: p) {
                    HStack {
                        AsyncImage(url: p.image) { $0.resizable().scaledToFill() } placeholder: { Color.secondary.opacity(0.1) }
                            .frame(width: 56, height: 56).clipShape(RoundedRectangle(cornerRadius: 14))
                        VStack(alignment: .leading) {
                            Text(p.name).font(.headline)
                            Text(Double(p.priceHalalas) / 100, format: .currency(code: "SAR"))
                        }
                    }
                }
            }
            .navigationDestination(for: Product.self) { ProductView(product: $0) }
            .navigationTitle("المنتجات")
            .task { await model.load() }
            .refreshable { await model.load() }
        }
    }
}
```
```bash
xcodebuild -scheme RiyadhShop -destination 'platform=iOS Simulator,name=iPhone 16' test
```

## Core moves
- `@Observable` classes with `@State` ownership; `@Bindable` for bindings; avoid the old `ObservableObject` in new code.
- `.task` for async loading tied to view lifetime (auto-cancelled); `.refreshable` for pull to refresh.
- Localize with String Catalogs (`Localizable.xcstrings`); add Arabic in Project, Info, Localizations. SwiftUI mirrors layout automatically for RTL.
- Use `.leading` and `.trailing`, never fixed left or right; test with the scheme option "Right to Left Pseudolanguage".
- Keychain for tokens (Security framework or KeychainAccess); never `UserDefaults`.
- SwiftData `@Model` for local persistence, `@Query` in views.
- Previews with `#Preview { CatalogView() }` and mock data for fast iteration.

## Pitfalls
- Heavy work in `body` recomputes on every state change; precompute in the model.
- Doing UI updates off the main actor; mark models `@MainActor` when they drive UI.
- Using `AsyncImage` for large lists without caching; use Nuke or Kingfisher for production feeds.

## Done when
- [ ] App runs on device in Arabic and English with correct mirroring.
- [ ] Unit tests and a UI test pass in CI with `xcodebuild test`.
- [ ] Tokens stored in Keychain.
- [ ] Dynamic Type at the largest size keeps layouts usable.
