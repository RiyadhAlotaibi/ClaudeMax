---
id: lang-verilog
title: Verilog
category: languages
tags: [verilog, hdl, fpga, rtl, iverilog, verilator]
summary: Write synthesizable Verilog RTL and testbenches, simulate with Icarus or Verilator, view waves, and avoid latches and races.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Verilog

**Use when:** designing digital logic for FPGAs or ASICs in Verilog-2005, writing a testbench, or debugging simulation versus hardware mismatches.

## Quick start
```bash
# (ask first) install: sudo apt install iverilog verilator gtkwave   /   brew install icarus-verilog verilator
iverilog -g2012 -Wall -o sim counter.v counter_tb.v && vvp sim
gtkwave counter.vcd
verilator --lint-only -Wall counter.v
yosys -p "synth_ice40 -top counter" counter.v      # quick synthesis check
```

## Snippet
```verilog
// counter.v: 8-bit counter with synchronous reset and enable
`default_nettype none
module counter #(parameter WIDTH = 8) (
    input  wire             clk,
    input  wire             rst,
    input  wire             en,
    output reg  [WIDTH-1:0] q,
    output wire             wrap
);
    always @(posedge clk) begin
        if (rst)      q <= {WIDTH{1'b0}};
        else if (en)  q <= q + 1'b1;
    end
    assign wrap = en && (q == {WIDTH{1'b1}});
endmodule
`default_nettype wire
```
```verilog
// counter_tb.v
`timescale 1ns/1ps
module counter_tb;
    reg clk = 0, rst = 1, en = 0;
    wire [7:0] q; wire wrap;
    counter dut (.clk(clk), .rst(rst), .en(en), .q(q), .wrap(wrap));
    always #5 clk = ~clk;                      // 100 MHz
    initial begin
        $dumpfile("counter.vcd"); $dumpvars(0, counter_tb);
        repeat (2) @(posedge clk);
        #1 rst = 0; en = 1;                    // change inputs away from the clock edge
        repeat (255) @(posedge clk);
        #1 if (q !== 8'hFF || wrap !== 1'b1) begin
            $display("FAIL q=%h wrap=%b", q, wrap); $fatal(1);
        end
        $display("PASS"); $finish;
    end
endmodule
```

## Core moves
- Sequential logic: `always @(posedge clk)` with non-blocking `<=` only.
- Combinational logic: `always @(*)` with blocking `=`, or `assign`; give every output a value on every path.
- Start files with `` `default_nettype none `` so typos become errors instead of implicit wires.
- Parameterise widths (`parameter WIDTH = 8`) and use sized literals (`8'hFF`, `1'b0`).
- Use `!==` and `===` in testbenches to catch `x` and `z`.
- Lint with `verilator --lint-only -Wall` before synthesis; read synthesis warnings about latches and width truncation.
- Synchronise asynchronous inputs through two flip-flops before use.

## Pitfalls
- A missing `else` or `case` default in combinational logic infers a latch.
- Mixing blocking and non-blocking assignments in clocked blocks creates simulation races that differ from hardware.
- Incomplete sensitivity lists (`always @(a)`) simulate differently from synthesis; use `@(*)`.
- Width mismatches silently truncate (`q + 1` on 8 bits wraps); check lint warnings.
- `initial` blocks and `#delays` are ignored by most synthesis tools; keep them in testbenches.

## Done when
- [ ] `verilator --lint-only -Wall` is clean.
- [ ] Testbench prints PASS and exits with `$fatal` on any failure.
- [ ] Synthesis report shows no inferred latches.
- [ ] Waveform reviewed for reset and edge cases (wrap, enable low).
