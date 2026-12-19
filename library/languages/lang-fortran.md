---
id: lang-fortran
title: Fortran
category: languages
tags: [fortran, hpc, scientific, gfortran, fpm, openmp, mpi]
summary: Write modern Fortran 2008+ for numerics and HPC with gfortran, fpm, modules, array syntax, OpenMP and MPI.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Fortran

**Use when:** working on scientific or engineering simulations, numerical libraries (LAPACK,
BLAS), weather or physics codes, or calling Fortran from Python.

## Quick start
```bash
sudo apt install gfortran                  # (ask first)  Windows: MSYS2 mingw-w64-ucrt-x86_64-gcc-fortran
gfortran -std=f2018 -Wall -Wextra -fcheck=all -g main.f90 -o main && ./main
gfortran -O3 -march=native -fopenmp main.f90 -o main_fast
fpm new shop && fpm run && fpm test        # Fortran Package Manager
```
```fortran
module stats
  use, intrinsic :: iso_fortran_env, only: dp => real64
  implicit none
contains
  pure function mean(x) result(m)
    real(dp), intent(in) :: x(:)
    real(dp) :: m
    m = sum(x) / size(x)
  end function mean
end module stats

program main
  use stats
  use, intrinsic :: iso_fortran_env, only: dp => real64
  implicit none
  real(dp), allocatable :: prices(:)
  prices = [250.0_dp, 90.0_dp, 140.0_dp]
  print '(a, f8.2)', 'mean = ', mean(prices)
  print *, 'above 100: ', count(prices > 100.0_dp)
end program main
```

## Core moves
- `implicit none` in every program unit; without it `i` to `n` are silently integers.
- Use `iso_fortran_env` kinds (`real64`) and literal suffixes (`1.0_dp`).
- Put procedures in modules so interfaces are checked at compile time.
- `intent(in/out/inout)` on every dummy argument; mark side-effect-free code `pure` or `elemental`.
- Array syntax and intrinsics (`sum`, `matmul`, `where`) are often as fast as hand loops.
- Arrays are column-major: loop the first index innermost.
- Parallelism: `!$omp parallel do` for shared memory, MPI (`mpif90`) for clusters, `do concurrent` as a hint.
- Call from Python with `f2py` (NumPy) or `bind(c)` plus ctypes.

## Pitfalls
- Literal `0.1` is single precision; write `0.1_dp`.
- Array bounds overruns are silent without `-fcheck=bounds`.
- Fixed-form `.f`/`.f77` files have column rules (code starts at column 7); use `.f90` free form.
- Passing an array section to an old external routine creates hidden copies.

## Done when
- [ ] Debug build with `-fcheck=all -Wall` runs clean.
- [ ] Results match a reference within a stated tolerance (e.g. 1e-12 relative).
- [ ] `fpm test` passes.
