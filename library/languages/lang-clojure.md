---
id: lang-clojure
title: Clojure
category: languages
tags: [clojure, lisp, jvm, functional, repl, clojurescript]
summary: Build Clojure apps REPL-first with deps.edn, immutable data, threading macros, spec or malli, and clojure.test.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Clojure

**Use when:** building data-heavy backends on the JVM, ClojureScript frontends, or anything that
benefits from immutable data and interactive REPL-driven development.

## Quick start
```bash
brew install clojure/tools/clojure        # (ask first)  Windows: scoop install clj-deps
clj -M -m shop.core
clj -X:test                                # with cognitect test-runner alias in deps.edn
```
```clojure
;; deps.edn
{:paths ["src"]
 :deps {org.clojure/clojure {:mvn/version "1.12.0"}}
 :aliases {:test {:extra-paths ["test"]
                  :extra-deps {io.github.cognitect-labs/test-runner
                               {:git/tag "v0.5.1" :git/sha "dfb30dd"}}
                  :exec-fn cognitect.test-runner.api/test}}}
```
```clojure
(ns shop.core
  (:require [clojure.string :as str]))

(def items [{:name "Oud" :price 250} {:name "Musk" :price 90} {:name "Amber" :price 140}])

(defn pricey [xs]
  (->> xs
       (filter #(> (:price %) 100))
       (sort-by :price)
       (map :name)))

(defn -main [& _]
  (println (str/join ", " (pricey items)))
  (println (update-in {:cart {:qty 1}} [:cart :qty] inc)))
```

## Core moves
- Model with plain maps and vectors; keywords as keys; no classes for data.
- Thread with `->` (first arg) and `->>` (last arg) to keep pipelines readable.
- REPL-driven: start an nREPL from your editor (Calva, CIDER, Cursive) and evaluate forms as you write.
- State: `atom` with `swap!` for local state; keep side effects at the edges.
- Validate data at boundaries with `clojure.spec.alpha` or malli.
- Transducers (`(into [] (comp (filter f) (map g)) xs)`) avoid intermediate collections.
- Build an uberjar with `tools.build`; tests with `clojure.test` (`deftest`, `is`, `testing`).

## Pitfalls
- Lazy sequences plus side effects: `map` with `println` may never run; use `run!` or `doseq`.
- Holding the head of a huge lazy seq causes out-of-memory errors.
- Reflection warnings slow Java interop; add `(set! *warn-on-reflection* true)` and type hints.
- Mixing up `->` and `->>` silently passes the value in the wrong slot.

## Done when
- [ ] `clj -X:test` passes.
- [ ] No reflection warnings in hot namespaces.
- [ ] External input validated with spec or malli.
