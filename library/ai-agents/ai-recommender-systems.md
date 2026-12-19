---
id: ai-recommender-systems
title: Recommendation systems
category: ai-agents
tags: [recommendations, collaborative-filtering, embeddings, ecommerce, ranking]
summary: Ship store recommendations from simple co-purchase rules to embeddings and ranking, with cold-start handling and offline metrics.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Recommendation systems

**Use when:** you want "customers also bought", personalized home pages or related products that lift basket size.

## Quick start
Co-purchase (item-item) in SQL:
```sql
SELECT a.product_id AS item, b.product_id AS also_bought, COUNT(*) AS n
FROM order_items a JOIN order_items b
  ON a.order_id = b.order_id AND a.product_id <> b.product_id
WHERE a.created_at > now() - interval '180 days'
GROUP BY 1, 2 HAVING COUNT(*) >= 5
ORDER BY item, n DESC;
```
Content-based for new products:
```python
vecs = embed([f"{p.name} {p.notes} {p.category}" for p in products])   # normalized
sims = vecs @ vecs.T          # cosine; top-k per row excluding self
```

## Core moves
- Ladder: popular items -> co-purchase -> content similarity -> matrix factorization (`implicit` ALS) -> learned ranker.
- Normalize co-purchase counts (lift or cosine) so bestsellers do not appear everywhere.
- Cold start: new products use content embeddings; new users get popular-in-city or seasonal picks.
- Business rules on top: in stock, not already bought (for non-consumables), price band, halal and age limits.
- Offline metrics: recall@10 and NDCG@10 on a time split; online: click-through and revenue per session.
- Explain recommendations ("Because you liked Oud Cambodi") to build trust.

## Pitfalls
- Recommending out-of-stock items. Filter at serve time.
- Feedback loop: only showing popular items makes them more popular. Reserve 10 to 20 percent for exploration.
- Using random splits; leaks future purchases into training.
- Recommending the exact item just bought (a 2 kg bag of dates) on the thank-you page.

## Done when
- [ ] Baseline (popular) metrics recorded and beaten offline.
- [ ] Stock and business filters applied at serve time.
- [ ] A/B test shows lift in revenue per session.
- [ ] Cold-start paths tested for new users and products.
