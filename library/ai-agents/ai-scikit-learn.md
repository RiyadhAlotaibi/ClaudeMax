---
id: ai-scikit-learn
title: Classical ML with scikit-learn
category: ai-agents
tags: [scikit-learn, machine-learning, classification, regression, pipelines]
summary: Train, validate and ship classical ML models with scikit-learn pipelines, cross-validation and honest metrics.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Classical ML with scikit-learn

**Use when:** you have tabular data (orders, customers, sensors) and want fast, explainable predictions like churn, demand or fraud scores.

## Quick start
```python
import pandas as pd
from sklearn.model_selection import train_test_split, cross_val_score
from sklearn.pipeline import Pipeline
from sklearn.compose import ColumnTransformer
from sklearn.preprocessing import OneHotEncoder, StandardScaler
from sklearn.ensemble import HistGradientBoostingClassifier
from sklearn.metrics import classification_report
import joblib

df = pd.read_csv("customers.csv")
X, y = df.drop(columns=["churned"]), df["churned"]
pre = ColumnTransformer([
    ("num", StandardScaler(), ["orders_90d", "avg_basket_sar", "days_since_last"]),
    ("cat", OneHotEncoder(handle_unknown="ignore"), ["city", "channel"])])
model = Pipeline([("pre", pre), ("clf", HistGradientBoostingClassifier())])
Xtr, Xte, ytr, yte = train_test_split(X, y, test_size=0.2, stratify=y, random_state=42)
print(cross_val_score(model, Xtr, ytr, cv=5, scoring="roc_auc").mean())
model.fit(Xtr, ytr); print(classification_report(yte, model.predict(Xte)))
joblib.dump(model, "churn.joblib")
```

## Core moves
- Always a `Pipeline` so preprocessing is fit only on training folds (no leakage).
- Start with a dumb baseline (majority class, last-value) and beat it.
- Gradient boosting (`HistGradientBoosting*`) is a strong default for tabular data.
- Pick the metric for the decision: ROC AUC for ranking, recall for fraud, MAE in SAR for demand.
- Time-based split for anything over time; random splits leak the future.
- Inspect with `permutation_importance` before trusting a feature.

## Pitfalls
- Features that include the answer (a "refund_issued" column predicting churn).
- Accuracy on imbalanced data (97 percent accurate by predicting "no fraud").
- Scaling the whole dataset before splitting.
- Shipping without saving the exact pipeline and library versions.

## Done when
- [ ] Beats the baseline on a held-out or time-split test set.
- [ ] Pipeline saved with `joblib` plus `requirements.txt`.
- [ ] Top features make business sense.
- [ ] Metric is tied to a real decision threshold.
