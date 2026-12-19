---
id: lang-c
title: C
category: languages
tags: [c, systems, gcc, clang, cmake, sanitizers, embedded]
summary: Build safe, portable C17 programs with strict warnings, sanitizers, CMake and tests, and avoid the classic memory bugs.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# C

**Use when:** writing systems code, embedded firmware, a native extension for Python or Node,
or maintaining an existing C codebase.

## Quick start
```bash
sudo apt install build-essential cmake gdb valgrind   # (ask first)
gcc -std=c17 -Wall -Wextra -Wpedantic -O2 -g main.c -o app
gcc -std=c17 -g -fsanitize=address,undefined main.c -o app_dbg && ./app_dbg
```
```c
#include <errno.h>
#include <stdio.h>
#include <stdlib.h>

int parse_int(const char *s, long *out) {
    char *end;
    errno = 0;
    long v = strtol(s, &end, 10);
    if (errno || end == s || *end != '\0') return -1;
    *out = v;
    return 0;
}

int main(int argc, char **argv) {
    long n;
    if (argc < 2 || parse_int(argv[1], &n) != 0) {
        fprintf(stderr, "usage: %s <int>\n", argv[0]);
        return EXIT_FAILURE;
    }
    printf("%ld\n", n * 2);
    return EXIT_SUCCESS;
}
```

## Core moves
- Always compile with `-Wall -Wextra -Wpedantic`; add `-Werror` in CI.
- Run tests under `-fsanitize=address,undefined` and once under `valgrind --leak-check=full`.
- Use `snprintf`, `strtol`, `fgets`; never `gets`, `sprintf` into fixed buffers, or `atoi`.
- Pair every `malloc` with exactly one `free`; set the pointer to `NULL` after freeing.
- Pass buffer length alongside every pointer: `void fill(char *buf, size_t len)`.
- CMake: `cmake -B build -DCMAKE_BUILD_TYPE=Debug && cmake --build build && ctest --test-dir build`.
- Static analysis: `clang-tidy`, `cppcheck --enable=all`, or `gcc -fanalyzer`.
- Unit tests with Unity or cmocka; format with `clang-format -i *.c *.h`.

## Pitfalls
- Signed integer overflow is undefined behavior; check before adding or use unsigned/`__builtin_add_overflow`.
- `sizeof(arr)` inside a function where `arr` is a parameter gives the pointer size, not the array size.
- Returning a pointer to a local variable: the stack frame is gone; allocate or take an out-param.
- Uninitialized locals hold garbage; initialize at declaration (`int count = 0;`).
- Off-by-one on strings: reserve space for the terminating `'\0'`.

## Done when
- [ ] Clean build with `-Wall -Wextra -Wpedantic -Werror`.
- [ ] ASan/UBSan run and `valgrind` report zero errors and zero leaks.
- [ ] Every input from users or files is length-checked.
- [ ] Tests run via `ctest` and pass.
