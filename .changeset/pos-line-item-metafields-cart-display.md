---
'@shopify/ui-extensions': patch
---

Document how POS shows line item metafields in the cart: each metafield appears under its line item as `key: value`, in every namespace. POS doesn't show a metafield whose key starts with `_` or whose value is empty, the same rules as line item properties. A `_` key hides a value from staff, not from other apps.
