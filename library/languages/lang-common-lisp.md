---
id: lang-common-lisp
title: Common Lisp
category: languages
tags: [common-lisp, lisp, sbcl, quicklisp, asdf, repl, macros]
summary: Develop Common Lisp interactively with SBCL, ASDF, Quicklisp and SLIME or Sly, using CLOS, conditions, macros and FiveAM tests.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Common Lisp

**Use when:** building long-running servers, DSL-heavy systems, symbolic AI or research code
that benefits from a live image, macros and a mature native compiler.

## Quick start
```bash
sudo apt install sbcl                        # (ask first)  Windows: winget install SBCL.SBCL
curl -O https://beta.quicklisp.org/quicklisp.lisp && sbcl --load quicklisp.lisp   # (ask first) then (quicklisp-quickstart:install)
sbcl --script shop.lisp
sbcl --eval '(ql:quickload :fiveam)' --eval '(asdf:test-system :shop)' --quit
```
```lisp
(defpackage :shop (:use :cl) (:export #:total #:main))
(in-package :shop)

(defstruct product name (price 0 :type integer))   ; price in halalas

(defparameter *items*
  (list (make-product :name "Oud" :price 25000)
        (make-product :name "Musk" :price 9000)))

(define-condition invalid-qty (error) ((value :initarg :value :reader value)))

(defun parse-qty (s)
  (let ((n (parse-integer s :junk-allowed t)))
    (if (and n (plusp n)) n (error 'invalid-qty :value s))))

(defun total (items)
  (loop for p in items sum (product-price p)))

(defun main ()
  (format t "Total: ~,2F SAR~%" (/ (total *items*) 100))
  (handler-case (parse-qty "x")
    (invalid-qty (e) (format t "bad qty: ~A~%" (value e)))))

(main)
```

## Core moves
- Develop in the REPL with SLIME or Sly (Emacs) or Alive (VS Code): compile one form with `C-c C-c`.
- Define systems in `shop.asd` with `asdf:defsystem` and load with `(asdf:load-system :shop)`.
- Conditions and restarts (`restart-case`) let callers choose recovery without unwinding.
- CLOS: `defclass`, `defgeneric`, `defmethod` with multiple dispatch and `:before`/`:after` methods.
- Write macros only when a function cannot do it; use `gensym` or `alexandria:with-gensyms` to avoid capture.
- Declare types in hot code `(declare (type fixnum n) (optimize (speed 3)))`; read SBCL's notes.
- Build an executable: `(sb-ext:save-lisp-and-die "shop" :executable t :toplevel #'shop:main)`.

## Pitfalls
- `eq` compares identity; use `eql` for numbers and chars, `equal` for strings and lists.
- Modifying quoted literals (`'(1 2 3)`) is undefined behavior; build with `list` or `copy-list`.
- Global variables without earmuffs (`*name*`) get confused with lexical ones.
- `setf` on an undefined variable at top level works in SBCL with a warning but is not portable; use `defvar`.

## Done when
- [ ] System loads with no warnings from `asdf:load-system`.
- [ ] FiveAM suite passes via `asdf:test-system`.
- [ ] Dependencies pinned (Quicklisp dist date or qlot/ocicl lockfile).
