# @shopify/ui-extensions-tester

## 2027.1.0-rc.10

### Minor Changes

- [#4833](https://github.com/Shopify/ui-extensions/pull/4833) [`432efd3`](https://github.com/Shopify/ui-extensions/commit/432efd328a84a92d98346d4447b71804f166cda8) Thanks [@avocadomayo](https://github.com/avocadomayo)! - Add `shopify.getCartMetafields(identifiers)` to the Checkout standard API and the `useCartMetafields(identifiers)` Preact hook, for reading cart metafields whose keys aren't declared in `shopify.extension.toml`. Each returns the cart metafields that match the given namespace and key pairs. The tester's mock `getCartMetafields()` returns an empty list, and `createGetCartMetafieldsResult()` builds the value a mocked `getCartMetafields()` returns.

### Patch Changes

- Updated dependencies [[`432efd3`](https://github.com/Shopify/ui-extensions/commit/432efd328a84a92d98346d4447b71804f166cda8)]:
  - @shopify/ui-extensions@2027.1.0-rc.10

## 2027.1.0-rc.9

### Patch Changes

- [#4839](https://github.com/Shopify/ui-extensions/pull/4839) [`2b01aac`](https://github.com/Shopify/ui-extensions/commit/2b01aac3808f99e755b46aa17bccdb6339efec79) Thanks [@SyndicateGit](https://github.com/SyndicateGit)! - Add `shopify.localization.marketsMetafields` to checkout UI extensions and to the order status `localization` of customer account UI extensions. It's a signal of the resolved market metafields that the extension requests with `owner_type = "MARKET"` in its `shopify.extension.toml`.

- Updated dependencies [[`2b802c4`](https://github.com/Shopify/ui-extensions/commit/2b802c4d6000c60c415723f8e7c17010226cfdd3), [`2b01aac`](https://github.com/Shopify/ui-extensions/commit/2b01aac3808f99e755b46aa17bccdb6339efec79), [`bb1d3b2`](https://github.com/Shopify/ui-extensions/commit/bb1d3b26ac7522c1cb530607fb5cb0f1a4e065af)]:
  - @shopify/ui-extensions@2027.1.0-rc.9

## 2027.1.0-rc.8

### Minor Changes

- [#4810](https://github.com/Shopify/ui-extensions/pull/4810) [`822deed`](https://github.com/Shopify/ui-extensions/commit/822deed3f8f911f4646cc38196815b1f5cfeec42) Thanks [@richard-gajda](https://github.com/richard-gajda)! - Add `shopify.appEvents.emit()` to POS UI extensions, including the `pos.app.ready.data` target. The tester provides a default mock for supported targets.

- [#4830](https://github.com/Shopify/ui-extensions/pull/4830) [`27f446c`](https://github.com/Shopify/ui-extensions/commit/27f446c6998666c20139348dfd50a0619772c9a6) Thanks [@vctrchu](https://github.com/vctrchu)! - Add required `shopify.extension.capabilities` (`ReadonlySignalLike<ExtensionCapability[]>`) and `ExtensionCapability` (`'block_checkout'`) to the POS UI extension API across all targets, along with `@shopify/ui-extensions-tester` mock defaults.

### Patch Changes

- [#4832](https://github.com/Shopify/ui-extensions/pull/4832) [`f79e22d`](https://github.com/Shopify/ui-extensions/commit/f79e22d74babcdcf0c064ea944ac85cd9bfd8502) Thanks [@rcaplanshopify](https://github.com/rcaplanshopify)! - Remove `localization.acceptedAddressInputFieldsForCountry` from the 2027-01 checkout `Localization` API, and the tester's `createAcceptedAddressInputFieldsForCountry` mock. Checkout is removing the method from every API version. `localization.country.acceptedAddressInputFields` still lists the address inputs of the buyer's country.

- Updated dependencies [[`dcd0da6`](https://github.com/Shopify/ui-extensions/commit/dcd0da62714e117dfb397522cdadeb25138e4600), [`bddf75d`](https://github.com/Shopify/ui-extensions/commit/bddf75d7d81f2ccc4a0fceff1f213dc8bdf2effe), [`822deed`](https://github.com/Shopify/ui-extensions/commit/822deed3f8f911f4646cc38196815b1f5cfeec42), [`27f446c`](https://github.com/Shopify/ui-extensions/commit/27f446c6998666c20139348dfd50a0619772c9a6), [`f79e22d`](https://github.com/Shopify/ui-extensions/commit/f79e22d74babcdcf0c064ea944ac85cd9bfd8502), [`e1fe717`](https://github.com/Shopify/ui-extensions/commit/e1fe71716b5b3dcc932d04abfc1baf99feb50043)]:
  - @shopify/ui-extensions@2027.1.0-rc.8

## 2027.1.0-rc.7

### Patch Changes

- Updated dependencies [[`32aafd8`](https://github.com/Shopify/ui-extensions/commit/32aafd8a5c76a5086cfa784955b5ee5e88c9101b)]:
  - @shopify/ui-extensions@2027.1.0-rc.7

## 2027.1.0-rc.6

### Patch Changes

- Updated dependencies [[`7c2226a`](https://github.com/Shopify/ui-extensions/commit/7c2226a584959af43feb8c981cb6c51a44e90445)]:
  - @shopify/ui-extensions@2027.1.0-rc.6

## 2027.1.0-rc.5

### Minor Changes

- [#4795](https://github.com/Shopify/ui-extensions/pull/4795) [`7f9b116`](https://github.com/Shopify/ui-extensions/commit/7f9b11643770152136011e99c47e4da0669788ed) Thanks [@js-goupil](https://github.com/js-goupil)! - Add `shopify.applyMetafieldChange()` to POS targets that can change the cart. It takes one metafield change, or a list of up to 25, and sets or removes metafields on the cart and its line items. It uses the change and result types of checkout UI extensions, plus two new line item change types: `updateCartLineMetafield` and `removeCartLineMetafield`. The tester's target mocks include a stub that resolves with success results.

- [#4796](https://github.com/Shopify/ui-extensions/pull/4796) [`1eb7650`](https://github.com/Shopify/ui-extensions/commit/1eb765083064c96bc044d75683adae93bd5fb37a) Thanks [@js-goupil](https://github.com/js-goupil)! - Add metafields to the POS Cart API: `cart.current.metafields` for the cart, and `metafields` on each line item through the new `CartLineItem` type, which `cart.current.lineItems` and `shopify.cartLineItem` now use. `addLineItem` accepts `metafields` in its options. The tester's mock cart and `createCartLineItem()` start with no metafields.

### Patch Changes

- Updated dependencies [[`7f9b116`](https://github.com/Shopify/ui-extensions/commit/7f9b11643770152136011e99c47e4da0669788ed), [`1eb7650`](https://github.com/Shopify/ui-extensions/commit/1eb765083064c96bc044d75683adae93bd5fb37a), [`eaeda5e`](https://github.com/Shopify/ui-extensions/commit/eaeda5e88511d3b90ff797f2487e3733b1d3a3a1)]:
  - @shopify/ui-extensions@2027.1.0-rc.5

## 2027.1.0-rc.4

### Patch Changes

- Updated dependencies [[`be426cc`](https://github.com/Shopify/ui-extensions/commit/be426ccf3195e05d12dcc302d7d59df6f0d32a77)]:
  - @shopify/ui-extensions@2027.1.0-rc.4

## 2027.1.0-rc.3

### Minor Changes

- [#4782](https://github.com/Shopify/ui-extensions/pull/4782) [`9ad9ab0`](https://github.com/Shopify/ui-extensions/commit/9ad9ab0abde705b0e461fde685c064a9522fcb39) Thanks [@fatbattk](https://github.com/fatbattk)! - Add `cart.capabilities` to the POS Cart API so extensions can check which cart methods are available, and deprecate `Cart.editable`. Add `createCartCapabilities` to `@shopify/ui-extensions-tester`.

### Patch Changes

- Updated dependencies [[`9ad9ab0`](https://github.com/Shopify/ui-extensions/commit/9ad9ab0abde705b0e461fde685c064a9522fcb39), [`267fb43`](https://github.com/Shopify/ui-extensions/commit/267fb43e92bd609c1e59159e86e7757a97184c06), [`85257a7`](https://github.com/Shopify/ui-extensions/commit/85257a7224b979531bd56f7e5daa597b118e9ca0)]:
  - @shopify/ui-extensions@2027.1.0-rc.3

## 2027.1.0-rc.2

### Patch Changes

- Updated dependencies [[`ab3b9c1`](https://github.com/Shopify/ui-extensions/commit/ab3b9c13274af22610610f93ac62e26fadc763ce), [`b246415`](https://github.com/Shopify/ui-extensions/commit/b246415ee31f677a2b6864b7102454c370c72877)]:
  - @shopify/ui-extensions@2027.1.0-rc.2

## 2027.1.0-rc.1

### Minor Changes

- [#4753](https://github.com/Shopify/ui-extensions/pull/4753) [`ee50e20`](https://github.com/Shopify/ui-extensions/commit/ee50e202ac825dc8b187151f3861846e02ee0407) Thanks [@shopify-github-actions-access](https://github.com/apps/shopify-github-actions-access)! - 2027-01-rc release

### Patch Changes

- Updated dependencies [[`61f1b65`](https://github.com/Shopify/ui-extensions/commit/61f1b65cbcd9d5d987ab309cd35a9eba758f695c), [`5c55af7`](https://github.com/Shopify/ui-extensions/commit/5c55af76da97a30d33a431df2425c22849462370), [`6df1771`](https://github.com/Shopify/ui-extensions/commit/6df1771bc1b87b5d663adc0cb63995a426faf8f9), [`ee50e20`](https://github.com/Shopify/ui-extensions/commit/ee50e202ac825dc8b187151f3861846e02ee0407)]:
  - @shopify/ui-extensions@2027.1.0-rc.1

## 2026.10.0

### Minor Changes

- [#4235](https://github.com/Shopify/ui-extensions/pull/4235) [`54b934a`](https://github.com/Shopify/ui-extensions/commit/54b934a59bd2709c7976d85d8210d7d8d42d2e56) Thanks [@vctrchu](https://github.com/vctrchu)! - Add Subscribable Storage to the POS Storage interface for reactive cross-target communication.

- [#4600](https://github.com/Shopify/ui-extensions/pull/4600) [`54c52f0`](https://github.com/Shopify/ui-extensions/commit/54c52f0a2731a48e7c1745cad4787c85fd9b04e1) Thanks [@one20](https://github.com/one20)! - Add Product Configuration should-render targets

- [`8152f17`](https://github.com/Shopify/ui-extensions/commit/8152f17ff00eb87e09b3189a59223fb65405007a) Thanks [@andrewmcgov](https://github.com/andrewmcgov)! - 2026-10-rc release

- [#4612](https://github.com/Shopify/ui-extensions/pull/4612) [`8e59844`](https://github.com/Shopify/ui-extensions/commit/8e59844f885f3df4e409964b5df370e5a58c7f21) Thanks [@aaronschubert0](https://github.com/aaronschubert0)! - Remove the POS Action API (`shopify.action.presentModal()`) from action render targets (`*.action.render`).

  Action render targets are themselves the modal destination that `presentModal()` opens, so exposing the Action API there had no meaningful destination — calling `shopify.action.presentModal()` from `pos.cart.line-item-details.action.render` (the one action render target that still exposed it) pushed another instance of the same target onto the navigation stack, rendering a duplicate modal on top of the already-open one.

  Action render targets now expose only `ActionTargetApi` plus their contextual APIs, matching every other `*.action.render` target. Extensions that need in-workflow navigation should use the Navigation API (`shopify.navigation`). This is a versioned breaking change: the surface is removed for API versions `2026-10` and later; older API versions keep their published types.

- [#4713](https://github.com/Shopify/ui-extensions/pull/4713) [`1c9845c`](https://github.com/Shopify/ui-extensions/commit/1c9845c08b47b58b47b4a301af6862ad0c20d4b8) Thanks [@henryStelle](https://github.com/henryStelle)! - Add `shopify.resolution.onSave` to the POS validation resolution targets so an extension can commit pending work before POS re-runs the intercepted validation. Registering a handler asynchronously returns an async cleanup function.

- [#4641](https://github.com/Shopify/ui-extensions/pull/4641) [`7ef321c`](https://github.com/Shopify/ui-extensions/commit/7ef321ce027bd60f744c1243d978a791fd26bb70) Thanks [@vctrchu](https://github.com/vctrchu)! - Add types for the POS validation resolution targets (`pos.cart.validations.resolution.render`, `pos.payment.validations.resolution.render`) and the target-scoped `shopify.resolution` API. Intercept event types now match their runtime payloads: plain objects carrying `type` and the event's data, no longer extending DOM `Event`.

- [#4671](https://github.com/Shopify/ui-extensions/pull/4671) [`6d1cd69`](https://github.com/Shopify/ui-extensions/commit/6d1cd693a0b77c14a1d3f4f43a9677a78d01fb1e) Thanks [@aaronschubert0](https://github.com/aaronschubert0)! - `extension.dispatch()` now stamps the dispatched event with its `type`, matching what the POS runtime delivers to `shopify.addEventListener` listeners, and accepts the payload without `type`. Assertions that compared a listener's argument to the raw payload should now expect the added `type` field.

- [#4686](https://github.com/Shopify/ui-extensions/pull/4686) [`9c1c670`](https://github.com/Shopify/ui-extensions/commit/9c1c670b052a39518083c41a4e8bca36c8182722) Thanks [@IHu04](https://github.com/IHu04)! - Remove the deprecated `session.currentSession.staffMemberId` property from POS UI extensions in API version 2026-10. Use the reactive `session.staffMember` signal to access the staff member who is currently pinned in to POS.

  This is a versioned breaking change. API versions 2026-07 and earlier retain their published types. The separate receipt event `session.staffMemberId` field is unchanged.

### Patch Changes

- [#4739](https://github.com/Shopify/ui-extensions/pull/4739) [`8692912`](https://github.com/Shopify/ui-extensions/commit/869291238f242d1d15f5dfef4a142871e0a7741b) Thanks [@rcaplanshopify](https://github.com/rcaplanshopify)! - Expose regional address components to checkout UI extensions:

  - `Country.acceptedAddressInputFields` (the buyer's current country; on checkout's `Country` only, not customer accounts') and `localization.acceptedAddressInputFieldsForCountry(countryCode)` (any country) list the address inputs a country's format carries, typed by the new `AcceptedAddressInputField`. They're guidance: `applyShippingAddressChange` doesn't reject a write because it includes fields outside the list. It still rejects unknown properties, wrong value types, missing approval scopes, a malformed `addressLineComponents`, components for a country without a component layout, and any `addressCode` write.
  - `MailingAddress` gains `addressLineComponents` (new `AddressLineComponents` type: `streetName`, `streetNumber`, `additionalInformation`, `district`, `subdistrict`) and `addressCode`.
  - `applyShippingAddressChange` accepts writes nested under `addressLineComponents`. `ShippingAddressChangeFieldError.field` is now `ShippingAddressChangeErrorField`, which widens `keyof MailingAddress` to include line component names and `'addressLineComponents'`.
  - The address autocomplete `suggest` and `format-suggestion` targets receive `target.acceptedAddressInputFields`. `AutocompleteAddress` accepts `addressLineComponents` and `addressCode`.
  - `@shopify/ui-extensions-tester`: the checkout mock's `localization.acceptedAddressInputFieldsForCountry()` resolves the flat address input fields, and `localization.country` carries the same list. The new `createAcceptedAddressInputFieldsForCountry(overrides?)` helper and `FLAT_ADDRESS_INPUT_FIELDS` model countries with regional address components.

  Breaking for custom implementations: `Localization` has a new required method, and exhaustive checks on `ShippingAddressChangeFieldError.field` need the new members.

- [#4631](https://github.com/Shopify/ui-extensions/pull/4631) [`67fd45b`](https://github.com/Shopify/ui-extensions/commit/67fd45b43b9d33d37498af336ff4ffd7a98e143d) Thanks [@aaronschubert0](https://github.com/aaronschubert0)! - Add `currency` to the POS Cart API so extensions can read the cart presentment currency.

- [#4672](https://github.com/Shopify/ui-extensions/pull/4672) [`432d2c9`](https://github.com/Shopify/ui-extensions/commit/432d2c963eb1d9d35bcdd1f660ceb757c764bcc6) Thanks [@js-goupil](https://github.com/js-goupil)! - Add `cart.updateLineItemQuantity` to the POS Cart API for API version 2026-10. The method updates one line item's quantity while preserving its properties, discounts, and selling plans.

- [#4744](https://github.com/Shopify/ui-extensions/pull/4744) [`42d1588`](https://github.com/Shopify/ui-extensions/commit/42d1588881ea9e8d5606177883bcfebb4174d43e) Thanks [@IHu04](https://github.com/IHu04)! - Add the POS Cash Drawer API (`shopify.cashDrawer`) to the `pos.home.tile.render` and `pos.home.modal.render` target types. POS already exposes the API on these targets at runtime, so the types now match what extensions can call.

- [#4655](https://github.com/Shopify/ui-extensions/pull/4655) [`3c4ff34`](https://github.com/Shopify/ui-extensions/commit/3c4ff345efb2628661e24cfeebf20620fb2c8d92) Thanks [@melissaluu](https://github.com/melissaluu)! - Remove unsupported bulk print action `shouldRender` targets from Admin UI extension types and generated docs.

- Updated dependencies [[`3106936`](https://github.com/Shopify/ui-extensions/commit/310693680f9037954deb89d8007c5fa42e400a3a), [`6e1670f`](https://github.com/Shopify/ui-extensions/commit/6e1670f6fef3e46a7877b6008147fcdda11c764d), [`2903675`](https://github.com/Shopify/ui-extensions/commit/2903675c5eb3246c46b8a4ff66ddbdc656cbed0a), [`644d6c0`](https://github.com/Shopify/ui-extensions/commit/644d6c083003b3d3d9cdaf4f4b59b22115e056ad), [`eb63a47`](https://github.com/Shopify/ui-extensions/commit/eb63a47ef412cee1068db8679059f2d507453f40), [`e54c7cc`](https://github.com/Shopify/ui-extensions/commit/e54c7cce9d67e64909103f857415e127da9bb080), [`96cf66d`](https://github.com/Shopify/ui-extensions/commit/96cf66d43ed69da55a9cd393232010d6d415e477), [`9d07293`](https://github.com/Shopify/ui-extensions/commit/9d07293b74769379590be3ae22d2e09fa576bf6e), [`0b0f4c0`](https://github.com/Shopify/ui-extensions/commit/0b0f4c0466dff17850f11b15d0175821bcc321ac), [`8692912`](https://github.com/Shopify/ui-extensions/commit/869291238f242d1d15f5dfef4a142871e0a7741b), [`8ee0082`](https://github.com/Shopify/ui-extensions/commit/8ee00826034869051bbc10dd8eae9305d5c028a8), [`e4768fe`](https://github.com/Shopify/ui-extensions/commit/e4768fef3efc4139e9a55091ce1c58813b3f8592), [`5f16688`](https://github.com/Shopify/ui-extensions/commit/5f1668883bf621e0bf8154e4d9eb9a478db6570c), [`54b934a`](https://github.com/Shopify/ui-extensions/commit/54b934a59bd2709c7976d85d8210d7d8d42d2e56), [`6ed2ff9`](https://github.com/Shopify/ui-extensions/commit/6ed2ff9dbce77c52a3e8e76baeccf64d525ef2e0), [`acbaf2d`](https://github.com/Shopify/ui-extensions/commit/acbaf2d819151fb0e45c419cd311eacde34641d4), [`ae2cd13`](https://github.com/Shopify/ui-extensions/commit/ae2cd13acee575bef8ed5e6049cdb59da433f427), [`54c52f0`](https://github.com/Shopify/ui-extensions/commit/54c52f0a2731a48e7c1745cad4787c85fd9b04e1), [`8152f17`](https://github.com/Shopify/ui-extensions/commit/8152f17ff00eb87e09b3189a59223fb65405007a), [`6d1cd69`](https://github.com/Shopify/ui-extensions/commit/6d1cd693a0b77c14a1d3f4f43a9677a78d01fb1e), [`67fd45b`](https://github.com/Shopify/ui-extensions/commit/67fd45b43b9d33d37498af336ff4ffd7a98e143d), [`432d2c9`](https://github.com/Shopify/ui-extensions/commit/432d2c963eb1d9d35bcdd1f660ceb757c764bcc6), [`42d1588`](https://github.com/Shopify/ui-extensions/commit/42d1588881ea9e8d5606177883bcfebb4174d43e), [`a7ddd4f`](https://github.com/Shopify/ui-extensions/commit/a7ddd4f56348be504a4b8db0d3b4a9ad7c98c9ba), [`e34b5a7`](https://github.com/Shopify/ui-extensions/commit/e34b5a78c8ce7344d9d99e43d2b231312b811bb7), [`72e6b9d`](https://github.com/Shopify/ui-extensions/commit/72e6b9d54806606ef60f9634c1efa60e6894e36d), [`8ebe439`](https://github.com/Shopify/ui-extensions/commit/8ebe4394d09019d059a5cf33fe83cde47ae6cd4b), [`d8b03c9`](https://github.com/Shopify/ui-extensions/commit/d8b03c99ac71e227d55743a5da657b94575e31b7), [`37919de`](https://github.com/Shopify/ui-extensions/commit/37919def152fc8f6686c4abb40793fe57ef528ff), [`565c318`](https://github.com/Shopify/ui-extensions/commit/565c318a25d7837aaf4e329da463f3d477606e63), [`3703a5b`](https://github.com/Shopify/ui-extensions/commit/3703a5b595263033025847f3b32cf2fd1a85614c), [`9f5ad67`](https://github.com/Shopify/ui-extensions/commit/9f5ad67dc13f3a4d4916cb4c7f7f4b0ee9e3e419), [`3001369`](https://github.com/Shopify/ui-extensions/commit/3001369d03fe3f12d8750ce73ad3e544392e6289), [`8e59844`](https://github.com/Shopify/ui-extensions/commit/8e59844f885f3df4e409964b5df370e5a58c7f21), [`1c9845c`](https://github.com/Shopify/ui-extensions/commit/1c9845c08b47b58b47b4a301af6862ad0c20d4b8), [`7ef321c`](https://github.com/Shopify/ui-extensions/commit/7ef321ce027bd60f744c1243d978a791fd26bb70), [`6f11a9d`](https://github.com/Shopify/ui-extensions/commit/6f11a9de30d5b55c48894ef5e57253bd763bd4a6), [`2ff93b3`](https://github.com/Shopify/ui-extensions/commit/2ff93b334fdd7332bd3cb938ab31b0b20f336236), [`3c4ff34`](https://github.com/Shopify/ui-extensions/commit/3c4ff345efb2628661e24cfeebf20620fb2c8d92), [`9c1c670`](https://github.com/Shopify/ui-extensions/commit/9c1c670b052a39518083c41a4e8bca36c8182722), [`bfe153f`](https://github.com/Shopify/ui-extensions/commit/bfe153f855cd64985ebad152c3a5fa5ae0f2fdc0)]:
  - @shopify/ui-extensions@2026.10.0

## 2026.10.0-rc.13

### Minor Changes

- [#4713](https://github.com/Shopify/ui-extensions/pull/4713) [`1c9845c`](https://github.com/Shopify/ui-extensions/commit/1c9845c08b47b58b47b4a301af6862ad0c20d4b8) Thanks [@henryStelle](https://github.com/henryStelle)! - Add `shopify.resolution.onSave` to the POS validation resolution targets so an extension can commit pending work before POS re-runs the intercepted validation. Registering a handler asynchronously returns an async cleanup function.

### Patch Changes

- Updated dependencies [[`a7ddd4f`](https://github.com/Shopify/ui-extensions/commit/a7ddd4f56348be504a4b8db0d3b4a9ad7c98c9ba), [`1c9845c`](https://github.com/Shopify/ui-extensions/commit/1c9845c08b47b58b47b4a301af6862ad0c20d4b8)]:
  - @shopify/ui-extensions@2026.10.0-rc.13

## 2026.10.0-rc.12

### Patch Changes

- Updated dependencies [[`2903675`](https://github.com/Shopify/ui-extensions/commit/2903675c5eb3246c46b8a4ff66ddbdc656cbed0a)]:
  - @shopify/ui-extensions@2026.10.0-rc.12

## 2026.10.0-rc.11

### Minor Changes

- [#4686](https://github.com/Shopify/ui-extensions/pull/4686) [`9c1c670`](https://github.com/Shopify/ui-extensions/commit/9c1c670b052a39518083c41a4e8bca36c8182722) Thanks [@IHu04](https://github.com/IHu04)! - Remove the deprecated `session.currentSession.staffMemberId` property from POS UI extensions in API version 2026-10. Use the reactive `session.staffMember` signal to access the staff member who is currently pinned in to POS.

  This is a versioned breaking change. API versions 2026-07 and earlier retain their published types. The separate receipt event `session.staffMemberId` field is unchanged.

### Patch Changes

- Updated dependencies [[`eb63a47`](https://github.com/Shopify/ui-extensions/commit/eb63a47ef412cee1068db8679059f2d507453f40), [`e54c7cc`](https://github.com/Shopify/ui-extensions/commit/e54c7cce9d67e64909103f857415e127da9bb080), [`9c1c670`](https://github.com/Shopify/ui-extensions/commit/9c1c670b052a39518083c41a4e8bca36c8182722)]:
  - @shopify/ui-extensions@2026.10.0-rc.11

## 2026.10.0-rc.10

### Minor Changes

- [#4671](https://github.com/Shopify/ui-extensions/pull/4671) [`6d1cd69`](https://github.com/Shopify/ui-extensions/commit/6d1cd693a0b77c14a1d3f4f43a9677a78d01fb1e) Thanks [@aaronschubert0](https://github.com/aaronschubert0)! - `extension.dispatch()` now stamps the dispatched event with its `type`, matching what the POS runtime delivers to `shopify.addEventListener` listeners, and accepts the payload without `type`. Assertions that compared a listener's argument to the raw payload should now expect the added `type` field.

### Patch Changes

- [#4672](https://github.com/Shopify/ui-extensions/pull/4672) [`432d2c9`](https://github.com/Shopify/ui-extensions/commit/432d2c963eb1d9d35bcdd1f660ceb757c764bcc6) Thanks [@js-goupil](https://github.com/js-goupil)! - Add `cart.updateLineItemQuantity` to the POS Cart API for API version 2026-10. The method updates one line item's quantity while preserving its properties, discounts, and selling plans.

- Updated dependencies [[`0b0f4c0`](https://github.com/Shopify/ui-extensions/commit/0b0f4c0466dff17850f11b15d0175821bcc321ac), [`6d1cd69`](https://github.com/Shopify/ui-extensions/commit/6d1cd693a0b77c14a1d3f4f43a9677a78d01fb1e), [`432d2c9`](https://github.com/Shopify/ui-extensions/commit/432d2c963eb1d9d35bcdd1f660ceb757c764bcc6)]:
  - @shopify/ui-extensions@2026.10.0-rc.10

## 2026.10.0-rc.9

### Patch Changes

- Updated dependencies [[`3106936`](https://github.com/Shopify/ui-extensions/commit/310693680f9037954deb89d8007c5fa42e400a3a), [`6e1670f`](https://github.com/Shopify/ui-extensions/commit/6e1670f6fef3e46a7877b6008147fcdda11c764d), [`644d6c0`](https://github.com/Shopify/ui-extensions/commit/644d6c083003b3d3d9cdaf4f4b59b22115e056ad), [`96cf66d`](https://github.com/Shopify/ui-extensions/commit/96cf66d43ed69da55a9cd393232010d6d415e477)]:
  - @shopify/ui-extensions@2026.10.0-rc.9

## 2026.10.0-rc.8

### Patch Changes

- [#4631](https://github.com/Shopify/ui-extensions/pull/4631) [`67fd45b`](https://github.com/Shopify/ui-extensions/commit/67fd45b43b9d33d37498af336ff4ffd7a98e143d) Thanks [@aaronschubert0](https://github.com/aaronschubert0)! - Add `currency` to the POS Cart API so extensions can read the cart presentment currency.

- [#4655](https://github.com/Shopify/ui-extensions/pull/4655) [`3c4ff34`](https://github.com/Shopify/ui-extensions/commit/3c4ff345efb2628661e24cfeebf20620fb2c8d92) Thanks [@melissaluu](https://github.com/melissaluu)! - Remove unsupported bulk print action `shouldRender` targets from Admin UI extension types and generated docs.

- Updated dependencies [[`e4768fe`](https://github.com/Shopify/ui-extensions/commit/e4768fef3efc4139e9a55091ce1c58813b3f8592), [`6ed2ff9`](https://github.com/Shopify/ui-extensions/commit/6ed2ff9dbce77c52a3e8e76baeccf64d525ef2e0), [`acbaf2d`](https://github.com/Shopify/ui-extensions/commit/acbaf2d819151fb0e45c419cd311eacde34641d4), [`67fd45b`](https://github.com/Shopify/ui-extensions/commit/67fd45b43b9d33d37498af336ff4ffd7a98e143d), [`3c4ff34`](https://github.com/Shopify/ui-extensions/commit/3c4ff345efb2628661e24cfeebf20620fb2c8d92)]:
  - @shopify/ui-extensions@2026.10.0-rc.8

## 2026.10.0-rc.7

### Minor Changes

- [#4641](https://github.com/Shopify/ui-extensions/pull/4641) [`7ef321c`](https://github.com/Shopify/ui-extensions/commit/7ef321ce027bd60f744c1243d978a791fd26bb70) Thanks [@vctrchu](https://github.com/vctrchu)! - Add types for the POS validation resolution targets (`pos.cart.validations.resolution.render`, `pos.payment.validations.resolution.render`) and the target-scoped `shopify.resolution` API. Intercept event types now match their runtime payloads: plain objects carrying `type` and the event's data, no longer extending DOM `Event`.

### Patch Changes

- Updated dependencies [[`5f16688`](https://github.com/Shopify/ui-extensions/commit/5f1668883bf621e0bf8154e4d9eb9a478db6570c), [`7ef321c`](https://github.com/Shopify/ui-extensions/commit/7ef321ce027bd60f744c1243d978a791fd26bb70), [`6f11a9d`](https://github.com/Shopify/ui-extensions/commit/6f11a9de30d5b55c48894ef5e57253bd763bd4a6)]:
  - @shopify/ui-extensions@2026.10.0-rc.7

## 2026.10.0-rc.6

### Patch Changes

- Updated dependencies [[`3001369`](https://github.com/Shopify/ui-extensions/commit/3001369d03fe3f12d8750ce73ad3e544392e6289), [`2ff93b3`](https://github.com/Shopify/ui-extensions/commit/2ff93b334fdd7332bd3cb938ab31b0b20f336236), [`bfe153f`](https://github.com/Shopify/ui-extensions/commit/bfe153f855cd64985ebad152c3a5fa5ae0f2fdc0)]:
  - @shopify/ui-extensions@2026.10.0-rc.6

## 2026.10.0-rc.5

### Major Changes

- [#4612](https://github.com/Shopify/ui-extensions/pull/4612) [`8e59844`](https://github.com/Shopify/ui-extensions/commit/8e59844f885f3df4e409964b5df370e5a58c7f21) Thanks [@aaronschubert0](https://github.com/aaronschubert0)! - Remove the POS Action API (`shopify.action.presentModal()`) from action render targets (`*.action.render`).

  Action render targets are themselves the modal destination that `presentModal()` opens, so exposing the Action API there had no meaningful destination — calling `shopify.action.presentModal()` from `pos.cart.line-item-details.action.render` (the one action render target that still exposed it) pushed another instance of the same target onto the navigation stack, rendering a duplicate modal on top of the already-open one.

  Action render targets now expose only `ActionTargetApi` plus their contextual APIs, matching every other `*.action.render` target. Extensions that need in-workflow navigation should use the Navigation API (`shopify.navigation`). This is a versioned breaking change: the surface is removed for API versions `2026-10` and later; older API versions keep their published types.

### Patch Changes

- Updated dependencies [[`d8b03c9`](https://github.com/Shopify/ui-extensions/commit/d8b03c99ac71e227d55743a5da657b94575e31b7), [`8e59844`](https://github.com/Shopify/ui-extensions/commit/8e59844f885f3df4e409964b5df370e5a58c7f21)]:
  - @shopify/ui-extensions@2026.10.0-rc.5

## 2026.10.0-rc.4

### Minor Changes

- [#4235](https://github.com/Shopify/ui-extensions/pull/4235) [`54b934a`](https://github.com/Shopify/ui-extensions/commit/54b934a59bd2709c7976d85d8210d7d8d42d2e56) Thanks [@vctrchu](https://github.com/vctrchu)! - Add Subscribable Storage to the POS Storage interface for reactive cross-target communication.

### Patch Changes

- Updated dependencies [[`54b934a`](https://github.com/Shopify/ui-extensions/commit/54b934a59bd2709c7976d85d8210d7d8d42d2e56)]:
  - @shopify/ui-extensions@2026.10.0-rc.4

## 2026.10.0-rc.3

### Patch Changes

- Updated dependencies [[`72e6b9d`](https://github.com/Shopify/ui-extensions/commit/72e6b9d54806606ef60f9634c1efa60e6894e36d)]:
  - @shopify/ui-extensions@2026.10.0-rc.3

## 2026.10.0-rc.2

### Minor Changes

- [#4600](https://github.com/Shopify/ui-extensions/pull/4600) [`54c52f0`](https://github.com/Shopify/ui-extensions/commit/54c52f0a2731a48e7c1745cad4787c85fd9b04e1) Thanks [@one20](https://github.com/one20)! - Add Product Configuration should-render targets

### Patch Changes

- Updated dependencies [[`54c52f0`](https://github.com/Shopify/ui-extensions/commit/54c52f0a2731a48e7c1745cad4787c85fd9b04e1)]:
  - @shopify/ui-extensions@2026.10.0-rc.2

## 2026.10.0-rc.1

### Major Changes

- [#4600](https://github.com/Shopify/ui-extensions/pull/4600) [`8152f17`](https://github.com/Shopify/ui-extensions/commit/8152f17ff00eb87e09b3189a59223fb65405007a) Thanks [@andrewmcgov](https://github.com/andrewmcgov)! - 2026-10-rc release

### Patch Changes

- Updated dependencies [[`ae2cd13`](https://github.com/Shopify/ui-extensions/commit/ae2cd13acee575bef8ed5e6049cdb59da433f427), [`8152f17`](https://github.com/Shopify/ui-extensions/commit/8152f17ff00eb87e09b3189a59223fb65405007a)]:
  - @shopify/ui-extensions@2026.10.0-rc.1

## 2026.7.1

### Patch Changes

- Updated dependencies [[`a87a7b3`](https://github.com/Shopify/ui-extensions/commit/a87a7b3943d46ea75e522527d152b3e50ef1bbd5)]:
  - @shopify/ui-extensions@2026.7.1

## 2026.7.0

### Minor Changes

- [#4489](https://github.com/Shopify/ui-extensions/pull/4489) [`8f27436`](https://github.com/Shopify/ui-extensions/commit/8f274366bdae412475113320e77bf1b6042ee735) Thanks [@akhayoon](https://github.com/akhayoon)! - Add `session.staffMember` for POS UI extensions so extensions can read and subscribe to the currently pinned staff member.

### Patch Changes

- [#4491](https://github.com/Shopify/ui-extensions/pull/4491) [`2399687`](https://github.com/Shopify/ui-extensions/commit/23996878ba8d12aa290a14b0f267d28ead3781f7) Thanks [@jasonblickhan](https://github.com/jasonblickhan)! - Add `admin.abandoned-checkout-index.action.render` and `admin.abandoned-checkout-index.action.should-render` extension targets for the abandoned checkout index page. This mirrors the action targets already available on other resource index pages (orders, customers, products, draft orders, etc.) and unblocks `admin.abandoned-checkout-index.action.link` admin link extensions.

- [#4468](https://github.com/Shopify/ui-extensions/pull/4468) [`84c8acd`](https://github.com/Shopify/ui-extensions/commit/84c8acd397c77dd9f34f75b93f0b3516e66f08a5) Thanks [@JoviDeCroock](https://github.com/JoviDeCroock)! - Narrow `AppHomeApi.intents` to a new `AppHomeIntents` shape that exposes a signal-like `request` so the runtime can stream link intents into a long-lived `admin.app.home.render` extension. `WithGeneratedIntents` continues to narrow `request.value` to the CLI-generated variants.

- [#4468](https://github.com/Shopify/ui-extensions/pull/4468) [`84c8acd`](https://github.com/Shopify/ui-extensions/commit/84c8acd397c77dd9f34f75b93f0b3516e66f08a5) Thanks [@JoviDeCroock](https://github.com/JoviDeCroock)! - Expose the `Tools` API on `AppHomeApi` so `admin.app.home.render` extensions can call `shopify.tools.register(...)` even before the CLI generates typed overloads. Adds a matching mock to `@shopify/ui-extensions-tester`.

- [#4499](https://github.com/Shopify/ui-extensions/pull/4499) [`e0e4f00`](https://github.com/Shopify/ui-extensions/commit/e0e4f003cd508ded2eafb0f3194c8ac92092ea51) Thanks [@charlesdobson](https://github.com/charlesdobson)! - Add `pick` action and `shopify/File` resource type to the admin Intents API, enabling extensions to open the file picker via `intents.invoke('pick:shopify/File', …)`.

- [#4544](https://github.com/Shopify/ui-extensions/pull/4544) [`7a403f6`](https://github.com/Shopify/ui-extensions/commit/7a403f6ef14e9f7234d5bda2634b7c3b75770e82) Thanks [@vctrchu](https://github.com/vctrchu)! - Remove native `Event` inheritance from POS event payload types.

- [#4535](https://github.com/Shopify/ui-extensions/pull/4535) [`d70009a`](https://github.com/Shopify/ui-extensions/commit/d70009a05130b86c296f59463d74e40e3ca4afe1) Thanks [@vctrchu](https://github.com/vctrchu)! - Remove the deprecated POS `.observe` event extension targets: `pos.transaction-complete.event.observe`, `pos.cash-tracking-session-start.event.observe`, `pos.cash-tracking-session-complete.event.observe`, and `pos.cart-update.event.observe`. These were early-access targets with effectively no production usage.

  Use the `pos.app.ready.data` background target instead: `shopify.addEventListener('transactioncomplete' | 'cashtrackingsessionstart' | 'cashtrackingsessioncomplete', callback)` for the event targets, and `shopify.cart.current.subscribe()` for cart updates.

  This also removes the `EventExtensionTargets`/`EventExtensionTarget` types and the `TransactionCompleteData`, `CashTrackingSessionStartData`, `CashTrackingSessionCompleteData`, and `CartUpdateEventData` payload types. The receipt-target type `TransactionCompleteWithReprintData` is unchanged.

- [#4349](https://github.com/Shopify/ui-extensions/pull/4349) [`f2b2b10`](https://github.com/Shopify/ui-extensions/commit/f2b2b10e99c4672c38b83cc048c2de93abbb7444) Thanks [@vividviolet](https://github.com/vividviolet)! - Publish package with admin.app.home.render target

- Updated dependencies [[`2399687`](https://github.com/Shopify/ui-extensions/commit/23996878ba8d12aa290a14b0f267d28ead3781f7), [`234aead`](https://github.com/Shopify/ui-extensions/commit/234aead78ce9ac90077a67fbc219897832aafd74), [`5d1769d`](https://github.com/Shopify/ui-extensions/commit/5d1769da4bba2d7cb7630f21dd0a34d75d993032), [`84c8acd`](https://github.com/Shopify/ui-extensions/commit/84c8acd397c77dd9f34f75b93f0b3516e66f08a5), [`84c8acd`](https://github.com/Shopify/ui-extensions/commit/84c8acd397c77dd9f34f75b93f0b3516e66f08a5), [`e0e4f00`](https://github.com/Shopify/ui-extensions/commit/e0e4f003cd508ded2eafb0f3194c8ac92092ea51), [`be8c9e2`](https://github.com/Shopify/ui-extensions/commit/be8c9e206525a41f2544810a328d901e2cdcbb95), [`b965a97`](https://github.com/Shopify/ui-extensions/commit/b965a97767d71320ea31293b94cc13e39ccd5893), [`338a696`](https://github.com/Shopify/ui-extensions/commit/338a696739672a058813810771d737d84bee5559), [`d607e02`](https://github.com/Shopify/ui-extensions/commit/d607e026f6652eafa19a1a3c8352a431b9ecc47b), [`19794cd`](https://github.com/Shopify/ui-extensions/commit/19794cd8ab69f661442b71891ece2a5bccd7efa1), [`060e669`](https://github.com/Shopify/ui-extensions/commit/060e669fb5ff34b30f7e8a8fb1b2696e038a4938), [`3785596`](https://github.com/Shopify/ui-extensions/commit/3785596844eb8ba8e56b6c2a9f0459b72e43d480), [`bf2184a`](https://github.com/Shopify/ui-extensions/commit/bf2184a8d55a756533c46a60bf022653b7bfc423), [`ea1b6f4`](https://github.com/Shopify/ui-extensions/commit/ea1b6f4c725cc61efa03f4d859ba82ea3d50c2d1), [`fe62c86`](https://github.com/Shopify/ui-extensions/commit/fe62c86217956ebf72c6b8e63b81d226f3a97da4), [`c9f995c`](https://github.com/Shopify/ui-extensions/commit/c9f995c0e40b9166123f7b135c3247bbd8e3c36d), [`cc5f4b3`](https://github.com/Shopify/ui-extensions/commit/cc5f4b3d624bcf12bb0ce4d8dc7d71ee0494ad1e), [`7a403f6`](https://github.com/Shopify/ui-extensions/commit/7a403f6ef14e9f7234d5bda2634b7c3b75770e82), [`9608767`](https://github.com/Shopify/ui-extensions/commit/96087678e4b82d80afd1efb5f9974f3e988024cd), [`d70009a`](https://github.com/Shopify/ui-extensions/commit/d70009a05130b86c296f59463d74e40e3ca4afe1), [`7129e7d`](https://github.com/Shopify/ui-extensions/commit/7129e7d73b03c7127cd4a255a668c15f800e2d9b), [`f2b2b10`](https://github.com/Shopify/ui-extensions/commit/f2b2b10e99c4672c38b83cc048c2de93abbb7444), [`f972657`](https://github.com/Shopify/ui-extensions/commit/f972657cc48c1b6a674f55ccb586e56d5be35e80), [`8f27436`](https://github.com/Shopify/ui-extensions/commit/8f274366bdae412475113320e77bf1b6042ee735), [`eb74ecc`](https://github.com/Shopify/ui-extensions/commit/eb74eccd35fdf7b6a780320c6eb3830cee7ea24f)]:
  - @shopify/ui-extensions@2026.7.0

## 2026.7.0-rc.7

### Patch Changes

- Updated dependencies [[`f972657`](https://github.com/Shopify/ui-extensions/commit/f972657cc48c1b6a674f55ccb586e56d5be35e80)]:
  - @shopify/ui-extensions@2026.7.0-rc.7

## 2026.7.0-rc.6

### Minor Changes

- [#4489](https://github.com/Shopify/ui-extensions/pull/4489) [`8f27436`](https://github.com/Shopify/ui-extensions/commit/8f274366bdae412475113320e77bf1b6042ee735) Thanks [@akhayoon](https://github.com/akhayoon)! - Add `session.staffMember` for POS UI extensions so extensions can read and subscribe to the currently pinned staff member.

### Patch Changes

- [#4491](https://github.com/Shopify/ui-extensions/pull/4491) [`2399687`](https://github.com/Shopify/ui-extensions/commit/23996878ba8d12aa290a14b0f267d28ead3781f7) Thanks [@jasonblickhan](https://github.com/jasonblickhan)! - Add `admin.abandoned-checkout-index.action.render` and `admin.abandoned-checkout-index.action.should-render` extension targets for the abandoned checkout index page. This mirrors the action targets already available on other resource index pages (orders, customers, products, draft orders, etc.) and unblocks `admin.abandoned-checkout-index.action.link` admin link extensions.

- [#4468](https://github.com/Shopify/ui-extensions/pull/4468) [`84c8acd`](https://github.com/Shopify/ui-extensions/commit/84c8acd397c77dd9f34f75b93f0b3516e66f08a5) Thanks [@JoviDeCroock](https://github.com/JoviDeCroock)! - Narrow `AppHomeApi.intents` to a new `AppHomeIntents` shape that exposes a signal-like `request` so the runtime can stream link intents into a long-lived `admin.app.home.render` extension. `WithGeneratedIntents` continues to narrow `request.value` to the CLI-generated variants.

- [#4468](https://github.com/Shopify/ui-extensions/pull/4468) [`84c8acd`](https://github.com/Shopify/ui-extensions/commit/84c8acd397c77dd9f34f75b93f0b3516e66f08a5) Thanks [@JoviDeCroock](https://github.com/JoviDeCroock)! - Expose the `Tools` API on `AppHomeApi` so `admin.app.home.render` extensions can call `shopify.tools.register(...)` even before the CLI generates typed overloads. Adds a matching mock to `@shopify/ui-extensions-tester`.

- Updated dependencies [[`2399687`](https://github.com/Shopify/ui-extensions/commit/23996878ba8d12aa290a14b0f267d28ead3781f7), [`84c8acd`](https://github.com/Shopify/ui-extensions/commit/84c8acd397c77dd9f34f75b93f0b3516e66f08a5), [`84c8acd`](https://github.com/Shopify/ui-extensions/commit/84c8acd397c77dd9f34f75b93f0b3516e66f08a5), [`338a696`](https://github.com/Shopify/ui-extensions/commit/338a696739672a058813810771d737d84bee5559), [`d607e02`](https://github.com/Shopify/ui-extensions/commit/d607e026f6652eafa19a1a3c8352a431b9ecc47b), [`fe62c86`](https://github.com/Shopify/ui-extensions/commit/fe62c86217956ebf72c6b8e63b81d226f3a97da4), [`cc5f4b3`](https://github.com/Shopify/ui-extensions/commit/cc5f4b3d624bcf12bb0ce4d8dc7d71ee0494ad1e), [`8f27436`](https://github.com/Shopify/ui-extensions/commit/8f274366bdae412475113320e77bf1b6042ee735)]:
  - @shopify/ui-extensions@2026.7.0-rc.6

## 2026.7.0-rc.5

### Patch Changes

- Updated dependencies [[`be8c9e2`](https://github.com/Shopify/ui-extensions/commit/be8c9e206525a41f2544810a328d901e2cdcbb95)]:
  - @shopify/ui-extensions@2026.7.0-rc.5

## 2026.7.0-rc.4

### Patch Changes

- Updated dependencies [[`060e669`](https://github.com/Shopify/ui-extensions/commit/060e669fb5ff34b30f7e8a8fb1b2696e038a4938)]:
  - @shopify/ui-extensions@2026.7.0-rc.4

## 2026.7.0-rc.3

### Patch Changes

- [#4349](https://github.com/Shopify/ui-extensions/pull/4349) [`f2b2b10`](https://github.com/Shopify/ui-extensions/commit/f2b2b10e99c4672c38b83cc048c2de93abbb7444) Thanks [@vividviolet](https://github.com/vividviolet)! - Publish package with admin.app.home.render target

- Updated dependencies [[`234aead`](https://github.com/Shopify/ui-extensions/commit/234aead78ce9ac90077a67fbc219897832aafd74), [`ea1b6f4`](https://github.com/Shopify/ui-extensions/commit/ea1b6f4c725cc61efa03f4d859ba82ea3d50c2d1), [`f2b2b10`](https://github.com/Shopify/ui-extensions/commit/f2b2b10e99c4672c38b83cc048c2de93abbb7444)]:
  - @shopify/ui-extensions@2026.7.0-rc.3

## 2026.7.0-rc.2

### Patch Changes

- Updated dependencies [[`bf2184a`](https://github.com/Shopify/ui-extensions/commit/bf2184a8d55a756533c46a60bf022653b7bfc423)]:
  - @shopify/ui-extensions@2026.7.0-rc.2

## 2026.7.0-rc.1

### Major Changes

- [`eb74ecc`](https://github.com/Shopify/ui-extensions/commit/eb74eccd35fdf7b6a780320c6eb3830cee7ea24f) Thanks [@lrsterrett](https://github.com/lrsterrett)! - 2026-07-rc release

### Patch Changes

- Updated dependencies [[`eb74ecc`](https://github.com/Shopify/ui-extensions/commit/eb74eccd35fdf7b6a780320c6eb3830cee7ea24f)]:
  - @shopify/ui-extensions@2026.7.0-rc.1

## 2026.4.0

### Minor Changes

- [#4114](https://github.com/Shopify/ui-extensions/pull/4114) [`9556ec6`](https://github.com/Shopify/ui-extensions/commit/9556ec6da13bc810bb1967f61afda2e9b4613884) Thanks [@kumar303](https://github.com/kumar303)! - Add `setUpExtension()` for Explicit Resource Management (`using` keyword) support.

### Patch Changes

- [#4148](https://github.com/Shopify/ui-extensions/pull/4148) [`3b9614b`](https://github.com/Shopify/ui-extensions/commit/3b9614b572b7eb84715dc7656364ad38c9a4ead2) Thanks [@lrsterrett](https://github.com/lrsterrett)! - Remove types for `ui` from checkout ui extension api as `ui` wasn't supported since 2025.10.0 For reference, closing a modal can be done declaritively on the modal polaris component, instead of the deprecated `ui.overlay.close`

- Updated dependencies [[`a5c2bbf`](https://github.com/Shopify/ui-extensions/commit/a5c2bbf71decdf210d46ad4d6dc814faa6c0912f), [`db7cec2`](https://github.com/Shopify/ui-extensions/commit/db7cec21f1fd428115d4540158f235a714b585de), [`3b9614b`](https://github.com/Shopify/ui-extensions/commit/3b9614b572b7eb84715dc7656364ad38c9a4ead2), [`6c3ac55`](https://github.com/Shopify/ui-extensions/commit/6c3ac5559c50553314cdea0993e39fcf853cc3d0), [`acd9002`](https://github.com/Shopify/ui-extensions/commit/acd9002d9d8768732bbbf19eccae268ffde9a07b), [`12df6f9`](https://github.com/Shopify/ui-extensions/commit/12df6f92b68bca036132b3c54a69e28e15330a65), [`21566b3`](https://github.com/Shopify/ui-extensions/commit/21566b391651653c8e3d626811d5b787b26f9fe3), [`b60a9a1`](https://github.com/Shopify/ui-extensions/commit/b60a9a18a1da763fe8c9c01ce4911c4754926cce), [`7408712`](https://github.com/Shopify/ui-extensions/commit/7408712b9d85eb4464560bf2078aa2a81a1ff3af), [`d1c35f2`](https://github.com/Shopify/ui-extensions/commit/d1c35f25cc86dfa1dcf8934a7b7cf5fa9856846a), [`77d447c`](https://github.com/Shopify/ui-extensions/commit/77d447c7f34151d3af49f6b7c4bc987558eec292)]:
  - @shopify/ui-extensions@2026.4.0

## 2026.4.0-rc.3

### Minor Changes

- [#4114](https://github.com/Shopify/ui-extensions/pull/4114) [`9556ec6`](https://github.com/Shopify/ui-extensions/commit/9556ec6da13bc810bb1967f61afda2e9b4613884) Thanks [@kumar303](https://github.com/kumar303)! - Add `setUpExtension()` for Explicit Resource Management (`using` keyword) support.

### Patch Changes

- [#4148](https://github.com/Shopify/ui-extensions/pull/4148) [`3b9614b`](https://github.com/Shopify/ui-extensions/commit/3b9614b572b7eb84715dc7656364ad38c9a4ead2) Thanks [@lrsterrett](https://github.com/lrsterrett)! - Remove types for `ui` from checkout ui extension api as `ui` wasn't supported since 2025.10.0 For reference, closing a modal can be done declaritively on the modal polaris component, instead of the deprecated `ui.overlay.close`

- Updated dependencies [[`3b9614b`](https://github.com/Shopify/ui-extensions/commit/3b9614b572b7eb84715dc7656364ad38c9a4ead2), [`7408712`](https://github.com/Shopify/ui-extensions/commit/7408712b9d85eb4464560bf2078aa2a81a1ff3af)]:
  - @shopify/ui-extensions@2026.4.0-rc.3

## 2026.4.0-rc.2

### Patch Changes

- Updated dependencies [[`db7cec2`](https://github.com/Shopify/ui-extensions/commit/db7cec21f1fd428115d4540158f235a714b585de), [`6c3ac55`](https://github.com/Shopify/ui-extensions/commit/6c3ac5559c50553314cdea0993e39fcf853cc3d0), [`12df6f9`](https://github.com/Shopify/ui-extensions/commit/12df6f92b68bca036132b3c54a69e28e15330a65), [`21566b3`](https://github.com/Shopify/ui-extensions/commit/21566b391651653c8e3d626811d5b787b26f9fe3), [`b60a9a1`](https://github.com/Shopify/ui-extensions/commit/b60a9a18a1da763fe8c9c01ce4911c4754926cce)]:
  - @shopify/ui-extensions@2026.4.0-rc.2
