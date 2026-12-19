---
id: lang-elm
title: Elm
category: languages
tags: [elm, frontend, functional, tea, no-runtime-errors]
summary: Build reliable Elm web frontends with The Elm Architecture, JSON decoders, ports, elm-test, elm-format and elm-review.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Elm

**Use when:** building a frontend where reliability and refactoring safety matter more than a
large component ecosystem, or maintaining an existing Elm app.

## Quick start
```bash
npm install -g elm elm-format elm-test elm-review   # (ask first)
elm init
elm reactor                                          # dev server on http://localhost:8000
elm make src/Main.elm --optimize --output=dist/main.js
elm-test && elm-review
```
```elm
module Main exposing (main)

import Browser
import Html exposing (Html, button, div, text)
import Html.Attributes exposing (class)
import Html.Events exposing (onClick)

type alias Model = { qty : Int, price : Float }

type Msg = Increment | Decrement

init : Model
init = { qty = 1, price = 250 }

update : Msg -> Model -> Model
update msg model =
    case msg of
        Increment -> { model | qty = model.qty + 1 }
        Decrement -> { model | qty = max 1 (model.qty - 1) }

view : Model -> Html Msg
view model =
    div [ class "cart" ]
        [ button [ onClick Decrement ] [ text "-" ]
        , text (String.fromInt model.qty)
        , button [ onClick Increment ] [ text "+" ]
        , text (" Total: " ++ String.fromFloat (model.price * toFloat model.qty) ++ " SAR")
        ]

main : Program () Model Msg
main = Browser.sandbox { init = init, update = update, view = view }
```

## Core moves
- The Elm Architecture: `Model`, `Msg`, `update`, `view`; `Browser.element` or `Browser.application` once you need commands.
- Custom types for state (`type RemoteData = Loading | Failure Http.Error | Success (List Product)`).
- Decode every JSON payload with `Json.Decode` pipelines; invalid data becomes a handled error, not a crash.
- Talk to JavaScript (localStorage, analytics) through ports only.
- `elm-format` on save; `elm-review` with `NoUnused` rules keeps code clean.
- Tests with elm-test: `test "min qty" <| \_ -> Expect.equal 1 (update Decrement init).qty`.

## Pitfalls
- Elm 0.19.1 forbids custom native/kernel JS in packages; plan interop through ports or custom elements.
- `Debug.log` and `Debug.todo` block `--optimize` builds; remove them before release.
- Giant single `update` functions; split by page with nested `Msg` types.
- Float formatting has no built-in decimals control; use `elm-community/string-extra` or format in a helper.

## Done when
- [ ] `elm make --optimize` builds without Debug usage.
- [ ] `elm-test` and `elm-review` pass.
- [ ] Every HTTP response is decoded with an explicit decoder.
