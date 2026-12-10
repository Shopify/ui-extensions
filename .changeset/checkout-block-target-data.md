---
'@shopify/ui-extensions': minor
---

Checkout block extensions can access the item or list API for their placement. Target-specific Preact hooks throw `ExtensionHasNoTargetError` when the block doesn't have the matching API.

For modules shared by block and static targets, use `shopify.extension.target` to identify the registered target. A block can also have a `target` property, so check `shopify.target?.value` when reading optional item data.
