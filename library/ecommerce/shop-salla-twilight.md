---
id: shop-salla-twilight
title: Salla Twilight Theme Development
category: ecommerce
tags: [salla, twilight, twig, theme, cli, web-components]
summary: Build custom Salla themes with the Twilight engine: Salla CLI, Twig templates, twilight.json settings and Salla web components.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Salla Twilight Theme Development

**Use when:** the store needs a fully custom Salla theme, such as the RiyadhShop look, beyond what dashboard settings allow.

## Quick start
Needs a free Salla Partners account and a demo store.
```bash
npm install -g @salla.sa/cli        # (ask first)
salla login
salla theme create                  # start from the Raed starter
cd my-theme && npm install          # (ask first)
salla theme preview                 # live preview on the demo store
salla theme publish                 # submit when ready (ask first)
```

## Snippet
Product card component, `src/views/components/product/card.twig`:
```twig
<article class="cm-card">
  <a href="{{ product.url }}" class="cm-card__media">
    <img src="{{ product.image.url }}" alt="{{ product.image.alt ?: product.name }}" loading="lazy" width="600" height="600">
  </a>
  <h3 class="cm-card__title"><a href="{{ product.url }}">{{ product.name }}</a></h3>
  <div class="cm-card__price">
    {% if product.is_on_sale %}
      <s>{{ product.regular_price|money }}</s> <strong>{{ product.sale_price|money }}</strong>
    {% else %}
      <strong>{{ product.price|money }}</strong>
    {% endif %}
  </div>
  <salla-add-product-button product-id="{{ product.id }}" product-status="{{ product.status }}"></salla-add-product-button>
</article>
```
Theme setting in `twilight.json` that merchants can edit:
```json
{ "settings": [
  { "id": "accent_color", "type": "color", "label": "Accent", "format": "color", "value": "#B07A45" },
  { "id": "show_trust_bar", "type": "boolean", "label": "Show trust bar", "value": true }
] }
```
Read it in Twig with `theme.settings.get('accent_color')` and pass it to CSS as `--cm-accent`.

## Core moves
- Structure: `src/views/layouts/master.twig`, `src/views/pages/` (index, product/single, product/index, cart, customer pages), `src/views/components/`, assets in `src/assets`.
- Use Salla web components (`salla-add-product-button`, `salla-cart-summary`, `salla-quantity-input`, `salla-rating-stars`) for cart, login and checkout logic instead of re-implementing them.
- Keep the page hooks (`{% hook 'head:start' %}` and the other hooks in the starter layouts) so apps and pixels installed by the merchant keep working.
- Build CSS with the bundled Tailwind and Webpack setup; put house tokens in one `:root` block and switch themes with a setting.
- RTL is the default; support English with logical properties and `dir` from the store language.
- Test with real store data in preview: long Arabic names, no image, sale price, out of stock.

## Pitfalls
- Hard-coding text in Arabic only. Use the translation helper `trans('...')` from the starter so both languages work.
- Removing hooks breaks merchant apps silently.
- Large unoptimised images in components. Use Salla image URLs with sizes and `loading="lazy"`.

## Done when
- [ ] `salla theme preview` works with no console errors.
- [ ] Product, category, cart and account pages render in Arabic and English.
- [ ] Merchant-editable settings appear in the dashboard.
- [ ] Mobile Lighthouse performance at least 80 on the product page.
