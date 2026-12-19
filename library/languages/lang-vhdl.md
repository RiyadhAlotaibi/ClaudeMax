---
id: lang-vhdl
title: VHDL
category: languages
tags: [vhdl, hdl, fpga, ghdl, numeric-std, vunit]
summary: Write strongly typed, synthesizable VHDL-2008 with numeric_std, clean processes, GHDL simulation and self-checking testbenches.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# VHDL

**Use when:** designing FPGA logic in VHDL (common in Europe, aerospace, defence and Xilinx/AMD or Intel flows), writing testbenches, or fixing type and simulation errors.

## Quick start
```bash
# (ask first) install: sudo apt install ghdl gtkwave   /   brew install ghdl
ghdl -a --std=08 counter.vhd counter_tb.vhd
ghdl -e --std=08 counter_tb
ghdl -r --std=08 counter_tb --wave=counter.ghw --stop-time=5us
gtkwave counter.ghw
pip install vunit_hdl     # (ask first) test framework: python run.py
```

## Snippet
```vhdl
-- counter.vhd
library ieee;
use ieee.std_logic_1164.all;
use ieee.numeric_std.all;

entity counter is
  generic (WIDTH : positive := 8);
  port (
    clk, rst, en : in std_logic;
    q    : out std_logic_vector(WIDTH - 1 downto 0);
    wrap : out std_logic
  );
end entity;

architecture rtl of counter is
  signal count : unsigned(WIDTH - 1 downto 0) := (others => '0');
begin
  process (clk)
  begin
    if rising_edge(clk) then
      if rst = '1' then
        count <= (others => '0');
      elsif en = '1' then
        count <= count + 1;
      end if;
    end if;
  end process;

  q    <= std_logic_vector(count);
  wrap <= '1' when en = '1' and count = (count'range => '1') else '0';
end architecture;
```
```vhdl
-- inside counter_tb architecture, after instantiating dut
clk <= not clk after 5 ns;
stim : process
begin
  rst <= '1'; wait for 20 ns; rst <= '0'; en <= '1';
  wait for 2550 ns;
  assert q = x"FF" report "expected FF, got " & to_hstring(q) severity failure;
  report "PASS"; std.env.finish;
end process;
```

## Core moves
- Use `ieee.numeric_std` with `unsigned` and `signed` for arithmetic; convert with `to_unsigned(n, width)`, `to_integer(u)`.
- Clocked processes: `process (clk)` plus `if rising_edge(clk)`; VHDL-2008 allows `process (all)` for combinational logic.
- Signals update after the process suspends; variables update immediately inside a process.
- Use `generic` for widths and `(others => '0')` aggregates for clean resets.
- Compile with `--std=08` for `to_hstring`, `process (all)`, reading `out` ports and `std.env.finish`.
- Self-checking testbenches with `assert ... severity failure`; scale up with VUnit or cocotb.

## Pitfalls
- Non-standard `std_logic_arith` and `std_logic_unsigned` conflict with `numeric_std`; do not mix them.
- Missing signals in a combinational sensitivity list cause simulation and synthesis mismatch; use `process (all)`.
- Assigning the same signal from two processes creates multiple drivers resolved to `'X'`.
- Combinational processes without a default assignment infer latches.
- Comparing `std_logic_vector` to an integer needs conversion; type errors are a feature, not a nuisance.

## Done when
- [ ] GHDL analyses and elaborates with `--std=08` and no warnings that matter.
- [ ] Testbench reports PASS and fails loudly on errors.
- [ ] Synthesis shows no latches or multiple drivers.
- [ ] Only `numeric_std` used for arithmetic.
