---
id: lang-cobol
title: COBOL
category: languages
tags: [cobol, gnucobol, mainframe, legacy, batch, fixed-point]
summary: Read, fix and test COBOL programs with GnuCOBOL, understand divisions, PIC clauses and file handling, and modernize safely.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# COBOL

**Use when:** maintaining banking, insurance or government batch programs, reading mainframe
copybooks, or preparing a COBOL system for migration.

## Quick start
```bash
sudo apt install gnucobol                  # (ask first)  Windows: SuperBOL or GnuCOBOL builds
cobc -x -free -Wall shop.cob -o shop && ./shop
cobc -x -std=ibm shop.cbl                  # fixed-format, IBM dialect
```
```cobol
       IDENTIFICATION DIVISION.
       PROGRAM-ID. SHOP.
       DATA DIVISION.
       WORKING-STORAGE SECTION.
       01  WS-PRICE        PIC 9(5)V99   VALUE 250.00.
       01  WS-QTY          PIC 9(3)      VALUE 3.
       01  WS-VAT-RATE     PIC V99       VALUE .15.
       01  WS-TOTAL        PIC 9(7)V99.
       01  WS-TOTAL-OUT    PIC Z,ZZZ,ZZ9.99.
       PROCEDURE DIVISION.
           COMPUTE WS-TOTAL ROUNDED =
               WS-PRICE * WS-QTY * (1 + WS-VAT-RATE)
               ON SIZE ERROR
                   DISPLAY "Total overflow"
                   STOP RUN
           END-COMPUTE
           MOVE WS-TOTAL TO WS-TOTAL-OUT
           DISPLAY "Total with VAT: " WS-TOTAL-OUT " SAR"
           STOP RUN.
```

## Core moves
- Four divisions: IDENTIFICATION, ENVIRONMENT (files), DATA (layouts), PROCEDURE (logic).
- `PIC 9(5)V99` is exact fixed-point decimal; COBOL math is ideal for money, keep it that way.
- Edited pictures (`Z,ZZ9.99`) format output; never compute with edited fields.
- Always add `ON SIZE ERROR` to `COMPUTE` and check `FILE STATUS` after every `OPEN`, `READ`, `WRITE`.
- Copybooks (`COPY CUSTREC.`) define shared record layouts; change them with every program that uses them.
- Structure logic with `PERFORM paragraph` and scope terminators (`END-IF`, `END-READ`), not `GO TO`.
- Test with characterization tests: capture input and output files from production runs, then diff.

## Pitfalls
- Fixed format: columns 1-6 sequence, 7 indicator, 8-72 code; text past column 72 is ignored silently.
- Truncation: moving `12345` into `PIC 9(3)` keeps `345` with no error.
- `COMP-3` (packed decimal) fields look like garbage in a text editor; use a copybook-aware viewer.
- A missing period ends a sentence in the wrong place and changes `IF` scope.

## Done when
- [ ] `cobc -Wall` compiles clean in the target dialect.
- [ ] Every file operation checks `FILE STATUS`.
- [ ] Output files match the reference run byte for byte.
