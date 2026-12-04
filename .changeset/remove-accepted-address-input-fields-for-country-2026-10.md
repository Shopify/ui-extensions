---
'@shopify/ui-extensions': patch
'@shopify/ui-extensions-tester': patch
---

Remove `localization.acceptedAddressInputFieldsForCountry` from the 2026-10 checkout `Localization` API, and the tester's `createAcceptedAddressInputFieldsForCountry` mock. Checkout is removing the method from every API version. `localization.country.acceptedAddressInputFields` still lists the address inputs of the buyer's country.
