---
id: app-flutter
title: Flutter
category: apps
tags: [flutter, dart, riverpod, go-router, ios, android]
summary: Build pixel-perfect iOS, Android, web and desktop apps in Dart with Flutter, Riverpod state, go_router and Arabic RTL localization.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Flutter

**Use when:** you want one codebase with a custom, brand-heavy UI that looks identical on every platform, with smooth 60 to 120 fps animation.

## Quick start
```bash
flutter create --org sa.example riyadh_shop && cd riyadh_shop   # (ask first)
flutter pub add flutter_riverpod go_router dio flutter_secure_storage intl   # (ask first)
flutter pub add flutter_localizations --sdk=flutter   # (ask first)
flutter run
```
```dart
// lib/main.dart
void main() => runApp(const ProviderScope(child: App()));

final router = GoRouter(routes: [
  GoRoute(path: '/', builder: (_, __) => const HomeScreen()),
  GoRoute(path: '/product/:id', builder: (_, s) => ProductScreen(id: s.pathParameters['id']!)),
]);

class App extends StatelessWidget {
  const App({super.key});
  @override
  Widget build(BuildContext context) => MaterialApp.router(
    routerConfig: router,
    locale: const Locale('ar'),
    supportedLocales: const [Locale('ar'), Locale('en')],
    localizationsDelegates: const [GlobalMaterialLocalizations.delegate, GlobalWidgetsLocalizations.delegate, GlobalCupertinoLocalizations.delegate],
    theme: ThemeData(colorSchemeSeed: const Color(0xFFA26B3C), useMaterial3: true, fontFamily: 'IBMPlexSansArabic'),
  );
}

// lib/product_provider.dart
final productProvider = FutureProvider.family<Product, String>((ref, id) async {
  final res = await ref.watch(dioProvider).get('/v1/products/$id');
  return Product.fromJson(res.data);
});

class ProductScreen extends ConsumerWidget {
  const ProductScreen({super.key, required this.id});
  final String id;
  @override
  Widget build(BuildContext context, WidgetRef ref) => ref.watch(productProvider(id)).when(
    data: (p) => Scaffold(appBar: AppBar(title: Text(p.name)), body: Image.network(p.image)),
    loading: () => const Center(child: CircularProgressIndicator()),
    error: (e, _) => Center(child: Text('حدث خطأ')),
  );
}
```
```bash
flutter build appbundle --release --obfuscate --split-debug-info=build/symbols
flutter build ipa --release
```

## Core moves
- Arabic RTL is automatic when the locale is `ar`; use `EdgeInsetsDirectional` and `AlignmentDirectional` instead of left and right.
- Strings with ARB files and `flutter gen-l10n` (`l10n.yaml`), accessed with `AppLocalizations.of(context)!.cartTitle`.
- Riverpod for state and dependency injection; keep widgets dumb, put logic in notifiers.
- `const` constructors everywhere they apply; it cuts rebuilds.
- Profile with `flutter run --profile` and DevTools; watch for jank on the raster thread.
- Bundle fonts in `pubspec.yaml` under `fonts:`; avoid runtime font downloads for Arabic.
- Tokens in `flutter_secure_storage`; API with Dio interceptors for auth refresh.

## Pitfalls
- Huge `build` methods; split into small widgets so only parts rebuild.
- `setState` after `dispose` from async calls; check `mounted`.
- Forgetting `--split-debug-info` symbols upload makes crash stacks unreadable.

## Done when
- [ ] `flutter analyze` is clean and `flutter test` passes.
- [ ] Arabic and English both render with correct direction.
- [ ] Release builds are obfuscated and symbols uploaded to crash reporting.
- [ ] Profile mode shows no frames over 16 ms on a mid-range Android device.
