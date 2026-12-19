---
id: lang-systemverilog
title: SystemVerilog
category: languages
tags: [systemverilog, hdl, verification, sva, uvm, verilator]
summary: Write SystemVerilog RTL with always_ff and always_comb, typed enums and interfaces, plus assertion-based and randomized verification.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# SystemVerilog

**Use when:** writing modern RTL for FPGA or ASIC, building verification environments (assertions, constrained random, UVM), or upgrading Verilog code. For plain Verilog-2005 see `lang-verilog`.

## Quick start
```bash
verilator --binary -j 0 --assert --trace -Wall top_tb.sv fifo.sv && ./obj_dir/Vtop_tb
verilator --lint-only -Wall fifo.sv
iverilog -g2012 -o sim top_tb.sv fifo.sv && vvp sim      # partial SV support
verible-verilog-lint fifo.sv && verible-verilog-format --inplace fifo.sv
```

## Snippet
```systemverilog
// fifo.sv: synchronous FIFO
module fifo #(parameter int WIDTH = 8, parameter int DEPTH = 16) (
  input  logic             clk, rst_n,
  input  logic             push, pop,
  input  logic [WIDTH-1:0] din,
  output logic [WIDTH-1:0] dout,
  output logic             full, empty
);
  localparam int AW = $clog2(DEPTH);
  logic [WIDTH-1:0] mem [DEPTH];
  logic [AW:0] wptr, rptr;                     // extra bit tells full from empty

  assign empty = (wptr == rptr);
  assign full  = (wptr[AW] != rptr[AW]) && (wptr[AW-1:0] == rptr[AW-1:0]);
  assign dout  = mem[rptr[AW-1:0]];

  always_ff @(posedge clk or negedge rst_n) begin
    if (!rst_n) begin
      wptr <= '0; rptr <= '0;
    end else begin
      if (push && !full)  begin mem[wptr[AW-1:0]] <= din; wptr <= wptr + 1'b1; end
      if (pop  && !empty) rptr <= rptr + 1'b1;
    end
  end

  // assertions: a push into a full FIFO or a pop from an empty one must not move the pointer
  a_no_overflow:  assert property (@(posedge clk) disable iff (!rst_n) full  && push |=> wptr == $past(wptr));
  a_no_underflow: assert property (@(posedge clk) disable iff (!rst_n) empty && pop  |=> rptr == $past(rptr));
  c_full:         cover  property (@(posedge clk) full);
endmodule
```

## Core moves
- `logic` replaces `reg` and `wire` for single-driver signals.
- `always_ff` for flops, `always_comb` for combinational logic, `always_latch` only when you mean it; tools then check intent.
- `typedef enum logic [1:0] {IDLE, RUN, DONE} state_t;` for readable FSMs; use `unique case` to flag missing branches.
- `package` for shared types and parameters, `interface` with `modport` to bundle bus signals.
- Assertions (SVA): `assert property (@(posedge clk) req |-> ##[1:3] ack);` plus `cover property` to prove scenarios happen.
- Constrained random: `class txn; rand bit [7:0] len; constraint c { len inside {[1:64]}; } endclass` then `t.randomize()`.
- Verilator 5 supports timing and many testbench constructs; commercial simulators (Questa, VCS, Xcelium) for full UVM.

## Pitfalls
- Assertions that can never fail prove nothing; check each one fires by injecting a bug (for example remove the `!full` guard).
- Non-synthesizable features (classes, dynamic arrays, `fork`) belong only in testbench code.
- `unique` and `priority` change synthesis; use them only when the condition is truly guaranteed.
- Unpacked array syntax `mem [DEPTH]` versus packed `[DEPTH-1:0]` affects how tools infer memory.
- Open-source tools support subsets of SV; confirm features with the chosen simulator early.

## Done when
- [ ] Lint (Verilator or Verible) is clean.
- [ ] Simulation passes with assertions enabled and each `cover` is hit.
- [ ] Synthesis maps memories to RAM blocks and shows no latches.
- [ ] Randomized tests run with multiple seeds.
