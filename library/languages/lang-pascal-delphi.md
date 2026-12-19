---
id: lang-pascal-delphi
title: Pascal and Delphi
category: languages
tags: [pascal, delphi, free-pascal, lazarus, object-pascal, windows]
summary: Build native Windows, macOS and Linux apps in Object Pascal with Free Pascal, Lazarus or Delphi, and maintain legacy Delphi code.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Pascal and Delphi

**Use when:** maintaining Delphi business apps, building fast native desktop tools with Lazarus,
or teaching structured programming with Pascal.

## Quick start
```bash
winget install FreePascal.FreePascalCompiler    # (ask first)  or install Lazarus IDE / Delphi Community Edition
fpc -Mobjfpc -Sh -O2 shop.pas && ./shop
lazbuild ShopApp.lpi                            # build a Lazarus project from the command line
```
```pascal
program Shop;
{$mode objfpc}{$H+}
uses SysUtils, Generics.Collections;

type
  TProduct = record
    Name: string;
    Price: Currency;
  end;

var
  Items: TList<TProduct>;
  P: TProduct;
begin
  Items := TList<TProduct>.Create;
  try
    P.Name := 'Oud';  P.Price := 250; Items.Add(P);
    P.Name := 'Musk'; P.Price := 90;  Items.Add(P);
    for P in Items do
      if P.Price > 100 then
        WriteLn(Format('%-8s %8.2f SAR', [P.Name, Double(P.Price)]));
  finally
    Items.Free;
  end;
end.
```

## Core moves
- Every `Create` gets a `try ... finally Obj.Free; end;` right after it.
- `{$H+}` makes `string` a reference-counted long string; always enable it.
- `Currency` (fixed 4 decimals) for money, not `Double`.
- Generics: `Generics.Collections` (`TList<T>`, `TDictionary<K,V>`, `TObjectList<T>` owns items).
- Delphi database apps: FireDAC with parameters (`Query.ParamByName('id').AsInteger := Id`).
- Unit tests with DUnitX (Delphi) or FPCUnit (Free Pascal).
- Free Pascal cross-compiles: `fpc -Tlinux -Px86_64`.

## Pitfalls
- Memory leaks from objects without `Free`; enable `ReportMemoryLeaksOnShutdown := True` in Delphi debug builds.
- Interfaces are reference counted; mixing interface and object references frees objects unexpectedly.
- Code written for Delphi may need `{$mode delphi}` in Free Pascal.
- Old Delphi `string` was ANSI; since Delphi 2009 it is UTF-16, so check byte-level code.

## Done when
- [ ] Builds without hints or warnings you have not reviewed.
- [ ] Leak report is empty on shutdown.
- [ ] DUnitX or FPCUnit tests pass.
