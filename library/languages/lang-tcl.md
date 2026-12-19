---
id: lang-tcl
title: Tcl
category: languages
tags: [tcl, tk, eda, scripting, vivado, expect]
summary: Write correct Tcl 8.6/9 for EDA tool automation (Vivado, Quartus), Tk GUIs and Expect, with braced expr and dicts.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Tcl

**Use when:** scripting FPGA and chip tools (Vivado, Quartus, Synopsys, Cadence), writing Expect automation, small Tk GUIs, or maintaining legacy Tcl.

## Quick start
```bash
# (ask first) install: brew install tcl-tk   /   sudo apt install tcl tk   /   Magicsplat Tcl on Windows
echo 'puts [info patchlevel]' | tclsh
tclsh build.tcl arg1 arg2
vivado -mode batch -source build.tcl -tclargs top_v2
tclsh all.tcl                  # tcltest suite runner
```

## Snippet
```tcl
#!/usr/bin/env tclsh
package require Tcl 8.6

proc parse_csv_line {line} {
    return [split [string trim $line] ","]
}

proc total_by_channel {file} {
    set totals [dict create]
    set fh [open $file r]
    fconfigure $fh -encoding utf-8
    gets $fh                          ;# skip header
    while {[gets $fh line] >= 0} {
        lassign [parse_csv_line $line] date channel amount
        if {![string is double -strict $amount]} continue
        dict incr totals $channel 0
        dict set totals $channel [expr {[dict get $totals $channel] + $amount}]
    }
    close $fh
    return $totals
}

dict for {ch sum} [total_by_channel [lindex $argv 0]] {
    puts [format "%-10s %10.2f" $ch $sum]
}
```

## Core moves
- Everything is a string; commands are `name arg arg`, `[cmd]` substitutes a result, `$var` a value.
- Always brace expressions: `expr {$a + $b}`, `if {$x > 0}`; faster and immune to double substitution.
- Use `list`, `lappend`, `lindex`, `lassign`, `lsort` for lists and `dict` for maps.
- `proc` arguments can have defaults (`{n 10}`) and varargs (`args`).
- Catch errors with `try { } on error {msg opts} { }` (8.6+) or `catch`.
- Organise with `namespace eval ::shop { ... }` and `package provide`.
- In Vivado, run non-project flows: `read_verilog`, `synth_design -top top`, `opt_design`, `place_design`, `route_design`, `write_bitstream`.

## Pitfalls
- Unbraced `expr $a + $b` re-parses values and can execute injected commands; brace every expr.
- A comment is only a comment where a command starts; inside a braced body `# }` can unbalance braces.
- `set x [list a b]` vs `set x "a b"` look the same but differ with spaces and special characters; build lists with `list`.
- Modifying a caller's variable needs `upvar 1 name local`.
- EDA tools ship their own Tcl version; check `info patchlevel` inside the tool.

## Done when
- [ ] Script runs in batch mode (`tclsh` or tool `-mode batch`) without prompts.
- [ ] No unbraced `expr` or `if` conditions remain.
- [ ] tcltest cases pass for helper procs.
- [ ] Errors exit with a non-zero code (`exit 1` in the error handler).
