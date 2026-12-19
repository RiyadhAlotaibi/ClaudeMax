---
id: shop-woocommerce
title: WooCommerce
category: ecommerce
tags: [woocommerce, wordpress, wp-cli, rest-api, php, hooks]
summary: Set up and extend WooCommerce with WP-CLI, the REST API and PHP hooks, including Saudi checkout fields, VAT and hardening.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# WooCommerce

**Use when:** the store runs on WordPress, or the owner wants full hosting control and low platform fees.

## Quick start
```bash
wp plugin install woocommerce --activate                     # (ask first)
wp option update woocommerce_currency SAR
wp option update woocommerce_default_country "SA:Riyadh"
wp option update woocommerce_calc_taxes yes
wp option update woocommerce_prices_include_tax yes
wp wc tax create --country=SA --rate=15 --name="VAT" --shipping=true --user=admin
wp wc product create --name="Oud Royal 100 ml" --regular_price=240 --sku=OUD-100 \
  --manage_stock=true --stock_quantity=50 --user=admin
```
REST API (keys from WooCommerce, Settings, Advanced, REST API, read-only for reports):
```bash
curl -s -u "$WC_KEY:$WC_SECRET" "https://example-shop.sa/wp-json/wc/v3/orders?status=processing&per_page=50"
```

## Snippet
Saudi checkout fields in a small plugin or `functions.php` of a child theme:
```php
add_filter('woocommerce_checkout_fields', function ($f) {
  unset($f['billing']['billing_company'], $f['billing']['billing_postcode']);
  $f['billing']['billing_phone']['placeholder'] = '05XXXXXXXX';
  $f['billing']['billing_short_address'] = [
    'label' => 'العنوان الوطني المختصر', 'placeholder' => 'RRRD2929',
    'required' => false, 'priority' => 65, 'class' => ['form-row-wide'] ];
  return $f;
});
add_action('woocommerce_after_checkout_validation', function ($data, $errors) {
  $p = preg_replace('/\D/', '', $data['billing_phone'] ?? '');
  if (!preg_match('/^(?:966|0)?5\d{8}$/', $p)) $errors->add('phone', 'رقم الجوال غير صحيح');
}, 10, 2);
```

## Core moves
- Use HPOS (High-Performance Order Storage), on by default in new installs, for faster order queries.
- Payment plugins: Moyasar, HyperPay, Tap, PayTabs for Mada and Apple Pay; official Tabby and Tamara plugins for BNPL.
- Shipping: carrier plugins or an aggregator such as Torod or OTO for SMSA, Aramex and SPL rates and labels.
- Arabic: set Site Language to Arabic, use an RTL-ready theme, translate with Loco Translate or WPML for bilingual.
- Performance: object cache (Redis), full-page cache excluding cart, checkout and my-account, images as WebP.
- Hardening: auto updates for minor core releases, 2FA for admins, limit login attempts, least-privilege Shop Manager role, daily off-site backups, WAF (Cloudflare or Wordfence).
- Customise with hooks in a plugin, never by editing WooCommerce core or parent theme files.

## Pitfalls
- Too many plugins (over 30) slow checkout and widen the attack surface. Audit and remove unused ones.
- Caching the cart or checkout pages leaks sessions between customers.
- Updating WooCommerce on production without a staging test breaks payment plugins.

## Done when
- [ ] Currency SAR, VAT 15% inclusive, Saudi address fields in checkout.
- [ ] Payment and shipping plugins pass a full test order.
- [ ] Backups, 2FA and updates configured.
