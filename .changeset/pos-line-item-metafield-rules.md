---
'@shopify/ui-extensions': patch
---

Document what POS does with line item metafields in `applyMetafieldChange()` and the `metafields` option of `addLineItem`: POS returns an error for cart changes in every cart, a line item can have at most 25 metafields, and a value can have at most 65,536 characters. The docs also say how POS and Shopify check values, when Shopify copies a value to the order, that sending values to Shopify is best effort, and that `pos.cart.validations.resolution.render` has `applyMetafieldChange()`.
