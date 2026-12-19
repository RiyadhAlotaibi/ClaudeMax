---
id: report-jupyter-to-report
title: Jupyter Notebook to Report
category: reports
tags: [jupyter, nbconvert, papermill, quarto, notebook, automation]
summary: Turn analysis notebooks into clean HTML or PDF reports without code cells, and re-run them with parameters each month.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Jupyter Notebook to Report

**Use when:** the analysis already lives in a notebook and the reader should see results, not code.

## Quick start
```bash
# Execute fresh, hide code, export HTML
jupyter nbconvert --to html --execute --no-input --output report-2026-11 analysis.ipynb

# Parameterised monthly run (ask first to install): pip install papermill
papermill analysis.ipynb runs/analysis-2026-11.ipynb -p month "2026-11" -p city "All"
jupyter nbconvert --to html --no-input runs/analysis-2026-11.ipynb

# Quarto for a polished PDF or HTML with a house theme (ask first to install Quarto)
quarto render analysis.ipynb --to html -M theme=cosmo -M toc=true
```
Mark the parameters cell with the tag `parameters` (View, Cell Toolbar, Tags):
```python
month = "2026-10"   # default, papermill overrides
city = "All"
```

## Core moves
- Restart and run all before exporting (`--execute`). A report from stale cells is a bug.
- Hide code with `--no-input`; hide single cells by tagging them `remove_input` and adding `--TagRemovePreprocessor.remove_input_tags remove_input`.
- First cell is Markdown with the executive summary built from variables, using `IPython.display.Markdown(f"Revenue SAR {rev:,.0f}")` so text and numbers never drift.
- Set chart defaults once at the top (house mplstyle or Plotly template).
- Keep data loading in a `.py` module and import it, so notebooks stay short and testable.
- Clear outputs before committing: `jupyter nbconvert --clear-output --inplace analysis.ipynb`, or use `nbstripout` (ask first to install).
- To PDF: export HTML then print with headless Edge (see report-html-to-pdf). `--to pdf` needs a full LaTeX install.

## Pitfalls
- Plotly charts vanish in HTML exports without `pio.renderers.default = "notebook_connected"` or `"notebook"`.
- Long-running cells time out in nbconvert. Add `--ExecutePreprocessor.timeout=600`.
- Printing whole DataFrames produces unreadable pages. Show `head(10)` or styled summaries.

## Done when
- [ ] Notebook runs top to bottom from a clean kernel.
- [ ] Exported report has no code cells or tracebacks.
- [ ] Summary text is generated from variables.
- [ ] Monthly run works with papermill parameters.
