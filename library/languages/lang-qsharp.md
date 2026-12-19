---
id: lang-qsharp
title: Q#
category: languages
tags: [qsharp, quantum, qdk, azure-quantum, python, simulation]
summary: Write and simulate quantum programs in Q# with the modern QDK, call them from Python, and estimate resources before hardware.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Q#

**Use when:** learning or prototyping quantum algorithms (Bell states, Grover, teleportation, phase estimation), running them on a local simulator, or estimating resources for Azure Quantum.

## Quick start
```bash
pip install qsharp            # (ask first) modern QDK, Python package with the Q# compiler and simulator
# VS Code: install the "Azure Quantum Development Kit (QDK)" extension (ask first)
python -c "import qsharp; print(qsharp.eval('1 + 1'))"
python run_bell.py
```
Create a project folder with `qsharp.json` (`{}` is enough) and `src/Main.qs`, or use VS Code "Create Q# project".

## Snippet
```qsharp
// src/Main.qs
import Std.Measurement.*;   // MResetZ

operation Main() : (Result, Result) {
    use (a, b) = (Qubit(), Qubit());
    H(a);                 // superposition
    CNOT(a, b);           // entangle: Bell state (|00> + |11>) / sqrt(2)
    let results = (M(a), M(b));
    Reset(a);             // qubits must be back in |0> before release
    Reset(b);
    return results;
}

operation RandomBits(n : Int) : Result[] {
    mutable bits : Result[] = [];
    for _ in 1..n {
        use q = Qubit();
        H(q);
        set bits += [MResetZ(q)];
    }
    return bits;
}
```
```python
# run_bell.py
from collections import Counter
import qsharp

qsharp.init(project_root=".")
shots = qsharp.run("Main()", shots=1000)
print(Counter(str(r) for r in shots))     # roughly half (Zero, Zero), half (One, One)
```

## Core moves
- `operation` for quantum code (side effects on qubits), `function` for pure classical logic.
- Allocate with `use q = Qubit();` or `use qs = Qubit[n];`; scope ends release them.
- Gates: `H`, `X`, `Y`, `Z`, `CNOT`, `CZ`, `Rx`, `Ry`, `Rz`, `SWAP`; measure with `M` or `MResetZ`.
- Immutable by default: `let`; mutate with `mutable x = 0;` and `set x += 1;`.
- Functors: `Adjoint Op` for the inverse and `Controlled Op` for controlled versions; declare with `is Adj + Ctl`.
- Run many shots from Python (`qsharp.run`) and analyse the histogram; `qsharp.estimate` gives physical qubit and runtime estimates.
- Use `DumpMachine()` (`import Std.Diagnostics.*;`) while debugging to print the simulator state vector.

## Pitfalls
- Releasing a qubit that is not in |0> raises a runtime error; reset or measure-and-reset first.
- Measurement collapses the state; you cannot read amplitudes on hardware, only sample results.
- Old QDK samples (`namespace` plus `open Microsoft.Quantum.*`, .NET `dotnet run` projects) are from the classic QDK; the modern QDK runs them mostly but tooling differs.
- The full-state simulator doubles memory per qubit; roughly 30 qubits is a practical local limit.
- Running on real Azure Quantum hardware costs money and needs an account; keep to the simulator unless the user asks (ask first).

## Done when
- [ ] Program compiles and runs locally via Python or VS Code.
- [ ] Shot histogram matches the expected distribution within sampling noise.
- [ ] All qubits are reset before release.
- [ ] Resource estimate recorded if the algorithm targets hardware.
