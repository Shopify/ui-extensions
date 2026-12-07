---
'@shopify/ui-extensions': minor
'@shopify/ui-extensions-tester': minor
---

Add `shopify.getCartMetafields(identifiers)` to the Checkout standard API and the `useCartMetafields(identifiers)` Preact hook, for reading cart metafields whose keys aren't declared in `shopify.extension.toml`. Each returns the cart metafields that match the given namespace and key pairs. The tester's mock `getCartMetafields()` returns an empty list, and `createGetCartMetafieldsResult()` builds the value a mocked `getCartMetafields()` returns.
