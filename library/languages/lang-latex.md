---
id: lang-latex
title: LaTeX
category: languages
tags: [latex, xelatex, lualatex, arabic, bibliography, documents]
summary: Typeset papers, theses and Arabic or bilingual documents in LaTeX with latexmk, XeLaTeX or LuaLaTeX, biblatex and clean tables.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# LaTeX

**Use when:** producing academic papers, theses, CVs, math-heavy documents or high-quality Arabic and bilingual PDFs.

## Quick start
```bash
# (ask first) install: winget install MiKTeX.MiKTeX   /   brew install --cask mactex-no-gui   /   sudo apt install texlive-full
latexmk -xelatex main.tex          # rebuilds as many times as needed
latexmk -lualatex -pvc main.tex    # continuous preview
latexmk -c                         # clean aux files
chktex main.tex                    # lint
```

## Snippet
```latex
% main.tex - compile with XeLaTeX
\documentclass[12pt,a4paper]{article}
\usepackage{fontspec}
\usepackage{polyglossia}
\setmainlanguage{arabic}
\setotherlanguage{english}
\newfontfamily\arabicfont[Script=Arabic,Scale=1.05]{Amiri}
\setmainfont{Libertinus Serif}
\usepackage{booktabs,siunitx,graphicx}
\usepackage[style=apa,backend=biber]{biblatex}
\addbibresource{refs.bib}
\usepackage[hidelinks]{hyperref}

\title{تقرير المبيعات السنوي}
\author{رياض العتيبي}
\date{\today}

\begin{document}
\maketitle

\section{الملخص}
ارتفعت المبيعات بنسبة \num{18.5}\% مقارنة بالعام السابق \parencite{smith2024}.

\begin{table}[ht]
  \centering
  \caption{الإيرادات حسب القناة}
  \begin{tabular}{l S[table-format=6.0]}
    \toprule
    القناة & {الإيراد} \\
    \midrule
    المتجر & 482000 \\
    التطبيق & 315500 \\
    \bottomrule
  \end{tabular}
\end{table}

\begin{english}
Inline English text keeps left-to-right direction.
\end{english}

\printbibliography
\end{document}
```

## Core moves
- Use `latexmk` instead of running the engine and biber by hand; it reruns until references settle.
- Arabic and custom fonts need XeLaTeX or LuaLaTeX with `fontspec`; pdfLaTeX cannot use system fonts.
- Bilingual: `polyglossia` (XeLaTeX) or `babel` with `\babelprovide` (LuaLaTeX, recommended for new documents).
- Bibliography: `biblatex` plus `biber`, entries in `refs.bib`, cite with `\parencite` or `\textcite`.
- Tables: `booktabs` rules (`\toprule`, `\midrule`, `\bottomrule`), no vertical lines; numbers aligned with `siunitx` `S` columns.
- Label and reference everything: `\label{fig:x}` then `\cref` (cleveref) or `\ref`.
- Split big documents with `\input{chapters/intro}`.

## Pitfalls
- Running `pdflatex` on a fontspec document fails with "requires XeTeX or LuaTeX"; set the engine in the editor or `.latexmkrc`.
- Special characters `% $ & # _ { } ~ ^ \` need escaping in text (`\%`, `\&`, `\_`).
- `undefined references` after one run is normal; latexmk handles reruns.
- Missing fonts: check with `fc-list | grep -i amiri` and install the font or change the name.
- Floats wander; use `[htbp]` and avoid forcing `[H]` everywhere.

## Done when
- [ ] `latexmk` builds with no errors and no undefined references or citations.
- [ ] `chktex` warnings reviewed.
- [ ] Arabic text shapes and joins correctly and runs right to left in the PDF.
- [ ] Fonts embedded (`pdffonts main.pdf` shows `emb yes`).
