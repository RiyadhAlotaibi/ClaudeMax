---
id: lang-dart
title: Dart
category: languages
tags: [dart, flutter, null-safety, async, isolates, pub]
summary: Write Dart 3 for Flutter and CLIs with sound null safety, records, patterns, sealed classes, async streams, isolates and dart test.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Dart

**Use when:** building Flutter apps (mobile, web, desktop), Dart CLIs or servers, or shared
business logic packages used by a Flutter UI.

## Quick start
```bash
winget install Google.DartSDK             # (ask first)  Flutter SDK already includes Dart
dart create -t console shop && cd shop
dart run && dart test && dart analyze && dart format .
dart compile exe bin/shop.dart -o shop
dart pub add http                         # (ask first)
```
```dart
import 'dart:isolate';

sealed class Payment {}
class Mada extends Payment { Mada(this.last4); final String last4; }
class Card extends Payment { Card(this.brand); final String brand; }

String describe(Payment p) => switch (p) {
      Mada(:final last4) => 'mada ****$last4',
      Card(:final brand) => '$brand card',
    };

(String, double) cheapest(List<(String, double)> items) =>
    items.reduce((a, b) => a.$2 <= b.$2 ? a : b);

Future<void> main() async {
  final items = [('Oud', 250.0), ('Musk', 90.0), ('Amber', 140.0)];
  final (name, price) = cheapest(items);
  print('$name ${price.toStringAsFixed(2)} SAR');
  print(describe(Mada('4242')));
  final sum = await Isolate.run(() => List.generate(1000000, (i) => i).reduce((a, b) => a + b));
  print(sum);
}
```

## Core moves
- Sound null safety: `String?` must be checked; `late` only when you can prove initialization.
- Dart 3 records `(String, double)` and destructuring patterns replace tiny classes.
- `sealed` classes plus `switch` expressions give exhaustive state handling (great for Bloc/Riverpod states).
- `async`/`await` for futures, `Stream` with `await for` for event sequences.
- Heavy CPU work goes to `Isolate.run` so the Flutter UI thread stays at 60/120 fps.
- `analysis_options.yaml` with `package:lints/recommended.yaml` or `flutter_lints`.
- Tests with `package:test` (`test('vat', () => expect(vat(100), 115))`); Flutter uses `flutter test`.

## Pitfalls
- Using `!` to silence null errors; it throws at runtime like any crash.
- Forgetting `await` makes errors vanish into an unawaited Future; enable the `unawaited_futures` lint.
- `const` constructors missing on widgets causes needless rebuilds in Flutter.
- `double` for money; store halalas as `int` or use the `decimal` package.

## Done when
- [ ] `dart analyze` reports no issues and `dart format --set-exit-if-changed .` passes.
- [ ] `dart test` (or `flutter test`) is green.
- [ ] No unchecked `!` on data from network or storage.
