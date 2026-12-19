---
id: lang-r
title: R
category: languages
tags: [r, statistics, tidyverse, ggplot2, data-analysis, renv]
summary: Analyse and plot data in R with tidyverse, ggplot2, renv for reproducibility and testthat for tests.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# R

**Use when:** the job is statistics, data cleaning, modelling or publication-quality charts, or an existing R script or package needs work.

## Quick start
```bash
# (ask first) install R: winget install RProject.R   /   brew install r
Rscript -e 'install.packages(c("renv","tidyverse","testthat"))'   # (ask first)
Rscript -e 'renv::init()'          # project-local library + renv.lock
Rscript analysis.R
Rscript -e 'testthat::test_dir("tests")'
Rscript -e 'lintr::lint_dir()'
```

## Snippet
```r
library(dplyr)
library(readr)
library(ggplot2)

sales <- read_csv("sales.csv", locale = locale(encoding = "UTF-8"))

monthly <- sales |>
  filter(!is.na(amount), amount > 0) |>
  mutate(month = lubridate::floor_date(date, "month")) |>
  group_by(month, channel) |>
  summarise(revenue = sum(amount), orders = n(), .groups = "drop")

p <- ggplot(monthly, aes(month, revenue, colour = channel)) +
  geom_line(linewidth = 1) +
  scale_y_continuous(labels = scales::label_comma()) +
  labs(title = "Monthly revenue", x = NULL, y = "SAR") +
  theme_minimal(base_size = 13)

ggsave("revenue.png", p, width = 8, height = 4.5, dpi = 200)
```

## Core moves
- Use the native pipe `|>` (R 4.1+) and dplyr verbs: `filter`, `mutate`, `group_by`, `summarise`, `arrange`, `left_join`.
- Vectorise: `x * 2` on the whole vector beats any loop; use `purrr::map` or `vapply` when you must iterate.
- Reproducibility: `renv::snapshot()` after adding packages, `renv::restore()` on a new machine.
- Paths with `here::here("data", "x.csv")`, never `setwd()` inside scripts.
- Reshape with `tidyr::pivot_longer` and `pivot_wider`.
- Models: `fit <- lm(y ~ x + group, data = df)`, then `summary(fit)` and `broom::tidy(fit)`.
- Reports: Quarto (`quarto render report.qmd`) mixes code, charts and text.

## Pitfalls
- `NA` spreads: `sum(x)` returns `NA` unless `na.rm = TRUE`; `x == NA` is always `NA`, use `is.na(x)`.
- Growing a vector inside a loop (`v <- c(v, i)`) is quadratic; preallocate or vectorise.
- `T` and `F` can be overwritten; always write `TRUE` and `FALSE`.
- Indexing starts at 1 and `x[0]` returns an empty vector silently.
- Factors from older code (pre 4.0 `stringsAsFactors = TRUE`) turn strings into levels; check with `str(df)`.

## Done when
- [ ] Script runs top to bottom with `Rscript` in a fresh session.
- [ ] `renv.lock` committed and `renv::status()` is clean.
- [ ] `testthat` tests pass for helper functions.
- [ ] Charts saved at fixed size and DPI with readable labels.
