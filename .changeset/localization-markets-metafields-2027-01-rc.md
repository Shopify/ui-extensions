---
'@shopify/ui-extensions': minor
'@shopify/ui-extensions-tester': patch
---

Add `shopify.localization.marketsMetafields` to checkout UI extensions and to the order status `localization` of customer account UI extensions. It's a signal of the resolved market metafields that the extension requests with `owner_type = "MARKET"` in its `shopify.extension.toml`. Each value comes from the most specific of the buyer's markets that sets it. In checkout, the signal updates when the buyer's markets change. On Thank you and order status targets, the values come from the markets of the order. Each value keeps its stored namespace and key, so compare them without regard to case. Market metafields have no `id`, and `appMetafields` doesn't return them. The tester's checkout and order status mocks give `localization.marketsMetafields` an empty list.
