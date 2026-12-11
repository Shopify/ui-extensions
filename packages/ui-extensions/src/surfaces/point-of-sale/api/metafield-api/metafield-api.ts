import type {
  MetafieldChange,
  MetafieldChangeResult,
} from '../../types/metafield';

/**
 * The `MetafieldApi` object provides methods for setting and removing [metafields](https://shopify.dev/docs/apps/build/custom-data/metafields) on the line items of the cart. Access these methods through `shopify.applyMetafieldChange()`.
 *
 * Whether `shopify.applyMetafieldChange()` exists depends on the extension target. It's available on exactly the targets that have the Cart API (`CartApi`), and on no other target:
 *
 * - `pos.home.tile.render`
 * - `pos.home.modal.render`
 * - `pos.product-details.action.menu-item.render`
 * - `pos.product-details.action.render`
 * - `pos.product-details.block.render`
 * - `pos.order-details.action.menu-item.render`
 * - `pos.order-details.action.render`
 * - `pos.order-details.block.render`
 * - `pos.draft-order-details.action.menu-item.render`
 * - `pos.draft-order-details.action.render`
 * - `pos.draft-order-details.block.render`
 * - `pos.customer-details.action.menu-item.render`
 * - `pos.customer-details.action.render`
 * - `pos.customer-details.block.render`
 * - `pos.cart.line-item-details.action.menu-item.render`
 * - `pos.cart.line-item-details.action.render`
 * - `pos.cart.validations.resolution.render`
 *
 * Targets without the Cart API, such as the post-purchase, receipt, and register details targets, don't have it. Neither do targets with a read-only cart (`ReadonlyCartApi`), such as `pos.app.ready.data` and `pos.payment.validations.resolution.render`: they can't change metafields.
 *
 * Only available on API version `2027-01` and later, on POS version 12.0.0 and later.
 * @publicDocs
 */
export interface MetafieldApi {
  /**
   * Creates, updates, or removes one metafield on one line item of the cart. Resolves with the result of the change. Only available on the targets that have the Cart API; see `MetafieldApi` for the list. Checkout UI extensions have a method with the same name and result types: [`applyMetafieldChange()` in checkout UI extensions](https://shopify.dev/docs/api/checkout-ui-extensions/latest/apis/metafields).
   *
   * - A change without a `namespace` uses the app-reserved namespace (`$app`) of the app that owns the extension. Other apps can't read values in an app-reserved namespace.
   * - An extension can also write shared namespaces, such as `custom`. It can't write the reserved namespace of another app.
   * - Line item changes (`updateCartLineMetafield`, `removeCartLineMetafield`) are available on line items being sold, including the new items of an exchange. They return an error for line items being returned.
   * - Cart changes (`updateCartMetafield`, `removeCartMetafield`) return an error in every cart. Set the value on a line item instead.
   * - A line item can have at most 25 metafields. A change that adds one more returns an error.
   * - A value can have at most 65,536 characters, whatever its type. A longer value returns an error.
   * - When an `ORDER_LINE_ITEM` metafield definition has the same namespace and key, the value must have the type of the definition and pass its validations. POS checks values on the device when it can, also while offline, and returns an error for a value that fails. Shopify checks every value when it creates the order.
   * - On a sale, Shopify copies a value to the order line item only when, at the time the order is created, an `ORDER_LINE_ITEM` metafield definition with the same namespace and key has the [cart to order copyable](https://shopify.dev/docs/apps/build/metafields/use-metafield-capabilities#cart-to-order-copyable) capability enabled. Otherwise, the value isn't copied. For values in the app-reserved namespace, declare that definition in the app's [configuration](https://shopify.dev/docs/apps/build/metafields/definitions). For a shared namespace, such as `custom`, the merchant creates the definition.
   * - On an exchange, Shopify copies the values of each new line item to the order line item that it creates. No cart to order copyable definition is needed.
   * - Sending values to Shopify is best effort, and the extension isn't notified when a value is lost. If Shopify refuses a value during checkout or offline order creation, POS might drop that value (or all line item metafields on an offline order) to complete the sale, or payment might fail. If Shopify refuses a value of an exchange, POS might drop the values of all new line items to complete the exchange.
   * - POS shows each line item metafield under its line item in the cart, as `key: value`, in every namespace, the app-reserved namespace included. It doesn't show a metafield whose key starts with `_` or whose value is empty. These are the rules that POS already uses for line item properties.
   * - Use a key that starts with `_` for a value that staff don't need to see, such as an internal ID. This hides the value from staff in the cart, not from other apps: in a shared namespace, such as `custom`, other apps' extensions can still read it. POS still sends the value with the sale, and the rules above decide whether it's copied to the order.
   *
   * This method doesn't reject. A change that can't be applied resolves with an `error` result, and the cart is left unchanged.
   *
   * @param change the metafield change to apply
   * @returns the result of the change
   */
  applyMetafieldChange(change: MetafieldChange): Promise<MetafieldChangeResult>;

  /**
   * Creates, updates, or removes several metafields on the line items of the cart in one cart update. Resolves with one result per change, in the same order as `changes`. Only available on the targets that have the Cart API; see `MetafieldApi` for the list.
   *
   * - A call accepts at most 25 changes. A longer list applies no change and resolves with an `error` result for every change.
   * - Each result is what `applyMetafieldChange()` would return for that change on its own. A cart change, or a list item that isn't a metafield change, resolves with an `error` result, and the other changes are still applied.
   * - Changes are applied in order. A change that fails is skipped, and the changes after it are still applied. When two changes target the same metafield (same line item, namespace, and key), the later successful change wins.
   * - All successful changes are applied in one cart update, so `cart.current` subscribers are notified once.
   *
   * The rules for each change are the same as for a single change. This method doesn't reject.
   *
   * @param changes the metafield changes to apply, at most 25
   * @returns one result per change, in the same order as `changes`
   */
  applyMetafieldChange(
    changes: MetafieldChange[],
  ): Promise<MetafieldChangeResult[]>;
}
