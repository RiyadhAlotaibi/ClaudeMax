---
id: lang-matlab
title: MATLAB and Octave
category: languages
tags: [matlab, octave, numerical, matrices, signal-processing, engineering]
summary: Write fast, vectorised MATLAB and GNU Octave code for numerics, signals and engineering with tests and batch runs.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# MATLAB and Octave

**Use when:** working on matrix math, signal or image processing, control systems or university engineering code in MATLAB or its free twin GNU Octave.

## Quick start
```bash
# (ask first) Octave install: winget install GNU.Octave   /   brew install octave
octave --no-gui --eval "disp(version)"
octave --no-gui script.m
matlab -batch "run('script.m')"          # MATLAB R2019a+ headless, exits on error
matlab -batch "results = runtests('tests'); assertSuccess(results)"
```

## Snippet
```matlab
% smooth_signal.m
function y = smooth_signal(x, k)
%SMOOTH_SIGNAL Moving average with window k (odd), same length as x.
  arguments            % MATLAB R2019b+; remove this block for Octave
    x (:,1) double
    k (1,1) double {mustBeInteger, mustBePositive} = 5
  end
  w = ones(k, 1) / k;
  y = conv(x, w, 'same');
end
```
```matlab
% demo.m
t = linspace(0, 1, 1000).';
x = sin(2*pi*5*t) + 0.3*randn(size(t));
y = smooth_signal(x, 21);
mask = abs(y) > 0.8;                 % logical indexing
fprintf('peaks: %d\n', nnz(mask));
plot(t, x, '.', t, y, 'LineWidth', 2); legend('raw', 'smoothed');
```

## Core moves
- Vectorise: `y = a .* x + b` instead of a `for` loop; element-wise ops use `.*`, `./`, `.^`.
- Preallocate before loops: `out = zeros(n, 1);`.
- Logical indexing: `x(x < 0) = 0;` and `find` only when you need positions.
- One public function per file, file name equals function name; local functions below it.
- Tests: function-based tests in `tests/` (`function tests = myTest, tests = functiontests(localfunctions); end`) run with `runtests`.
- Profile with `profile on; run; profile viewer` and time with `tic`/`toc` or `timeit`.

## Pitfalls
- `'` is the conjugate transpose; use `.'` for a plain transpose of complex data.
- Using `i` or `j` as loop variables shadows the imaginary unit; use `k` or `1i`.
- `A / B` is matrix right division, not element-wise; use `./` for element-wise.
- Octave accepts `#` comments, `!=` and `++`, which MATLAB rejects; stick to MATLAB syntax for shared code.
- Growing arrays inside loops (`v(end+1) = x`) is slow for large n.
- `arguments` blocks, `string` arrays and many toolboxes do not exist in Octave.

## Done when
- [ ] Code runs headless with `matlab -batch` or `octave --no-gui` without errors.
- [ ] `runtests` passes.
- [ ] No loops left that a vectorised expression could replace in hot paths.
- [ ] Toolbox dependencies listed (`matlab.codetools.requiredFilesAndProducts`).
