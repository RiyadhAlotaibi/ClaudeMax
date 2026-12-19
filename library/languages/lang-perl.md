---
id: lang-perl
title: Perl
category: languages
tags: [perl, perl5, scripting, regex, cpan, text-processing]
summary: Write safe modern Perl 5.36+ with strict, warnings and signatures, powerful regexes, CPAN modules via cpanm, and Test::More with prove.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Perl

**Use when:** maintaining Perl systems, writing text-processing and log-crunching scripts,
sysadmin automation, or one-liners that beat sed and awk.

## Quick start
```bash
winget install StrawberryPerl.StrawberryPerl      # (ask first)  Linux/macOS usually have perl
cpanm --local-lib=local Mojolicious Text::CSV      # (ask first)
perl -Ilocal/lib/perl5 shop.pl orders.csv
prove -lr t/
perl -ne 'print if /ERROR/' app.log                # one-liner grep
```
```perl
use v5.36;                     # enables strict, warnings, say and signatures
use utf8;
use open qw(:std :encoding(UTF-8));
use Text::CSV;

sub total ($items) {
    my $sum = 0;
    $sum += $_->{price} * $_->{qty} for @$items;
    return $sum;
}

my $file = shift @ARGV or die "usage: $0 orders.csv\n";
my $csv  = Text::CSV->new({ binary => 1, auto_diag => 1 });
open my $fh, '<', $file or die "cannot open $file: $!";
my $header = $csv->getline($fh);
$csv->column_names(@$header);
my @items;
while (my $row = $csv->getline_hr($fh)) {
    push @items, $row if $row->{name} =~ /^\w+$/;
}
close $fh;
say sprintf('Total: %.2f SAR', total(\@items));
```

## Core moves
- Always `use v5.36;` (or `use strict; use warnings;`) at the top of every file.
- Three-argument `open` with lexical handles, and `or die` with `$!` on every open.
- Regexes: `/x` for commented patterns, named captures `(?<qty>\d+)` read via `$+{qty}`, `\Q$var\E` to quote input.
- References for nested data: `$order->{items}[0]{price}`; dump with `Data::Dumper` or `Data::Printer`.
- Use CPAN instead of reinventing: Text::CSV, JSON::PP, Path::Tiny, DBI with placeholders (`?`).
- Tests: `Test::More` (`is`, `is_deeply`, `done_testing`) in `t/*.t`, run with `prove -lr t/`.
- Style and lint with `perltidy` and `perlcritic --stern`.

## Pitfalls
- Context matters: `my $n = @list` gives the count, `my ($first) = @list` the first item.
- `==` compares numbers, `eq` compares strings; `"abc" == 0` is true with a warning.
- Interpolating user input into SQL or shell commands; use DBI placeholders and list-form `system`.
- Unicode bugs from missing `use utf8` and encoding layers; set them explicitly for Arabic text.

## Done when
- [ ] `perl -c` and `perlcritic` pass on every file.
- [ ] `prove -lr t/` is green.
- [ ] Dependencies listed in `cpanfile`.
