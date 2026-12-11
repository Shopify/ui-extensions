---
'@shopify/ui-extensions': minor
'@shopify/ui-extensions-tester': patch
---

Add `shopify.localization.marketsMetafields` to checkout UI extensions and to the order status `localization` of customer account UI extensions. It's a signal of the resolved market metafields that the extension requests with `owner_type = "MARKET"` in its `shopify.extension.toml`. Each value comes from the most specific of the buyer's markets that sets it.
