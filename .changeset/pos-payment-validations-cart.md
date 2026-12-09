---
'@shopify/ui-extensions': minor
---

POS `paymentvalidations` events can now include a `cart` snapshot. It's optional: only a sale can include it, and returns, exchanges and payments toward an existing order's balance don't.
