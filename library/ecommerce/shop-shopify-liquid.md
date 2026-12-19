---
id: shop-shopify-liquid
title: Shopify Themes with Liquid
category: ecommerce
tags: [shopify, liquid, theme, online-store-2, cli, sections]
summary: Develop Shopify Online Store 2.0 themes with Liquid, JSON templates, sections and blocks, using Shopify CLI and Theme Check.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Shopify Themes with Liquid

**Use when:** customising or building a Shopify theme, for example porting the RiyadhShop design to Shopify.

## Quick start
```bash
npm install -g @shopify/cli@latest          # (ask first)
shopify theme init riyadh-theme             # clones Dawn as a starting point
cd riyadh-theme
shopify theme dev --store your-store.myshopify.com     # hot reload preview
shopify theme check                          # lint Liquid and performance issues
shopify theme push --unpublished             # upload as a new draft theme (ask first)
```

## Snippet
`sections/cm-featured.liquid`:
```liquid
<section class="cm-featured" style="--cm-accent: {{ section.settings.accent }}">
  <h2 class="cm-h2">{{ section.settings.heading | escape }}</h2>
  <div class="cm-grid">
    {%- for product in section.settings.collection.products limit: section.settings.limit -%}
      <a class="cm-card" href="{{ product.url }}">
        {{ product.featured_image | image_url: width: 600 | image_tag: loading: 'lazy', widths: '300,600', alt: product.title }}
        <h3>{{ product.title }}</h3>
        <span>{{ product.price | money_with_currency }}</span>
      </a>
    {%- endfor -%}
  </div>
</section>
{% schema %}
{ "name": "Featured (ClaudeMax)",
  "settings": [
    { "type": "text", "id": "heading", "label": "Heading", "default": "Best sellers" },
    { "type": "collection", "id": "collection", "label": "Collection" },
    { "type": "range", "id": "limit", "min": 2, "max": 12, "step": 1, "default": 4, "label": "Products" },
    { "type": "color", "id": "accent", "label": "Accent", "default": "#B07A45" } ],
  "presets": [{ "name": "Featured (ClaudeMax)" }] }
{% endschema %}
```

## Core moves
- OS 2.0: pages are JSON templates (`templates/product.json`) listing sections; merchants rearrange them in the editor.
- Put design tokens in `config/settings_schema.json` (colours, fonts) and output them once as CSS variables in `layout/theme.liquid`.
- Images: always `image_url` with `width` plus `image_tag` with `widths` for responsive srcset.
- Arabic stores: enable Arabic in Settings, Languages; use `{{ 'key' | t }}` with `locales/ar.json`; set `dir` with `{% if request.locale.iso_code == 'ar' %}rtl{% else %}ltr{% endif %}`.
- Set the store currency to SAR and check `money_with_currency` format in Settings, General.
- Keep JavaScript small and deferred; Theme Check flags parser-blocking scripts.
- Use `shopify theme pull` before editing a theme that merchants also edit in the admin.

## Pitfalls
- Editing the live theme directly. Always work on an unpublished copy.
- `theme push` overwriting merchant changes to JSON templates. Pull first or use `--only`.
- Liquid loops over large collections (over 50 items) slow rendering; paginate.

## Done when
- [ ] `shopify theme check` passes with no errors.
- [ ] Sections are editable in the theme editor with presets.
- [ ] Arabic locale renders RTL and translated strings.
