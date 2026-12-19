---
id: report-chart-choice
title: Chart Choice Guide
category: reports
tags: [charts, dataviz, chart-selection, best-practice]
summary: Pick the right chart from the question being asked, with hard rules on bars, lines, pies, colours and labels.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Chart Choice Guide

**Use when:** before drawing any chart in a report or dashboard, to decide its type, ordering and labelling.

## Quick start
| Question the reader asks | Chart | Rule |
| --- | --- | --- |
| How did it change over time? | Line | 1 to 5 series, time on x, start y at 0 for counts |
| Which is biggest? | Horizontal bar, sorted | Sort descending, label values on bars |
| Part of a whole, 2 to 4 parts | Stacked bar or donut | Never more than 4 slices |
| Part of a whole over time | 100% stacked area or bars | Max 5 categories, group the rest as Other |
| Distribution | Histogram or box plot | State bin width |
| Relationship of two numbers | Scatter | Add trend line only if r is reported |
| Progress to target | Bullet chart or progress bar | Show target marker |
| Steps where users drop off | Funnel bars | Show step conversion % |
| Two periods compared | Slope chart or grouped bars | Same colour per category |
| One number | KPI card | No chart at all |

## Core moves
- Write the chart title as the finding: "Riyadh drives 46% of revenue", not "Revenue by city".
- Bars start at zero, always. Lines may zoom only when the axis label says so.
- Sort categorical bars by value unless the order has meaning (months, funnel steps, sizes).
- Use one accent colour for the point of the story and grey (#C9C1B6) for context.
- Direct labels beat legends. Put the series name at the end of each line.
- Maximum 7 colours in one chart. House order: #B07A45, #1F8A70, #D4A73C, #C96A8A, #6B3FA0, #22C9A0, #7A7068.
- Dual y axes are banned. Use two charts stacked with a shared x axis.

## Pitfalls
- Pie with 9 slices: switch to sorted bars.
- 3D, shadows and gradients inside data marks distort size. Keep marks flat.
- Red and green as the only difference fails for colour-blind readers. Add icons or +/- signs.
- Truncated bar axis exaggerating a 2% change: reset to zero or use a dot plot.

## Done when
- [ ] Each chart answers one question stated in its title.
- [ ] Axes have units, bars start at zero, colours are 7 or fewer.
- [ ] The chart still reads in greyscale print.
