---
'@shopify/ui-extensions': minor
---

Checkout UI extensions: `applyMetafieldChange()` can set and remove a metafield on one cart line, with the new change types `MetafieldUpdateCartLineChange` (`type: 'updateCartLineMetafield'`) and `MetafieldRemoveCartLineChange` (`type: 'removeCartLineMetafield'`). Each change names the line by the `id` from the cart lines API. Changing a line metafield also requires the cart instruction `lines.canUpdateCartLine`.
