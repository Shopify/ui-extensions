import {CountryCode} from './country-code';
import {TaxLine} from './tax-line';
import {DiscountAllocation} from './discount-allocation';
import type {Order} from './order';
import type {CartMetafield, MetafieldInput} from './metafield';
import type {MutableCartApiContent} from '../api/cart-api/cart-api';

/**
 * The properties that every cart has.
 */
interface CartBase {
  /**
   * Indicates whether the cart is currently editable. An `undefined` value should be treated as `true` for backward compatibility. Use this to determine if cart modification operations are allowed.
   *
   * It's `false` for `Return` and `Exchange` carts.
   * @deprecated Use `capabilities` instead.
   */
  editable?: boolean;
  /**
   * Which Cart API methods are available right now.
   */
  capabilities: CartCapabilities;
  /**
   * The subtotal amount of the cart before taxes and discounts, formatted as a currency string.
   */
  subtotal: string;
  /**
   * The total tax amount for the cart, formatted as a currency string.
   */
  taxTotal: string;
  /**
   * The final total amount including all items, taxes, and discounts, formatted as a currency string.
   */
  grandTotal: string;
  /**
   * The ISO 4217 currency code for this cart.
   */
  currency: string;
  /**
   * The cart note to set during bulk update. Replaces existing note or sets new note if none exists. Set to `undefined` to remove current note.
   */
  note?: string;
  /**
   * The cart-level discount to apply during bulk update. Replaces existing cart discount. Set to `undefined` to remove current discount.
   */
  cartDiscount?: Discount;
  /**
   * An array of cart-level discounts to apply during bulk update. Replaces all existing cart discounts with the provided array.
   */
  cartDiscounts: Discount[];
  /**
   * The customer to associate with the cart during bulk update. Replaces existing customer or converts guest cart to customer cart.
   */
  customer?: Customer;
  /**
   * The line items in the cart. In a `Return` or `Exchange` cart, these are only the new items in the exchange. The returned items are in `cart.return.lineItems`.
   */
  lineItems: CartLineItem[];
  /**
   * The cart's [metafields](https://shopify.dev/docs/apps/build/custom-data/metafields). Extensions can read them here, but can't change them: `shopify.applyMetafieldChange()` returns an error for a cart change. To set a value, set it on a line item.
   *
   * Lists the metafields in shared namespaces, such as `custom`, and the metafields in the reserved namespace of the app that owns the extension. Metafields in other apps' reserved namespaces aren't included. Always empty in `'Return'` and `'Exchange'` carts, which can't have cart metafields.
   *
   * Only available on API version `2027-01` and later, on POS version 12.0.0 and later.
   */
  metafields: CartMetafield[];
  /**
   * The custom key-value properties to apply to the line item. Merged with existing properties—duplicate keys overwrite existing values.
   */
  properties: Record<string, string>;
}

/**
 * Represents the shopping cart state, including line items, pricing, customer information, and applied discounts. Provides comprehensive access to all cart data and operations.
 *
 * Check `cartType` to tell a sale from a return or exchange. Return and exchange carts also have `return`, with the original order and the returned items.
 *
 * `cartType`, `capabilities`, and return and exchange carts are available as of POS version 12.0.0.
 * @publicDocs
 */
export type Cart = CartBase &
  (
    | {
        /**
         * The kind of cart.
         */
        cartType: 'Checkout' | 'Unsupported';
      }
    | {
        /**
         * The kind of cart.
         */
        cartType: 'Return' | 'Exchange';
        /**
         * The original order and the items selected for return.
         */
        return: {
          /** The order that's being returned. Its `name` is empty when POS doesn't know it. */
          order: Order;
          /** The items selected for return. */
          lineItems: ReturnLineItem[];
        };
      }
  );

/**
 * The kind of cart that a `Cart` represents.
 *
 * - `'Checkout'`: A regular sale.
 * - `'Return'`: A return. The returned items are in `cart.return.lineItems`.
 * - `'Exchange'`: A return with new items in exchange. The new items are in `cart.lineItems`.
 * - `'Unsupported'`: A POS flow that extensions don't support. Extensions can't change the cart and shouldn't rely on its contents.
 * @publicDocs
 */
export type CartType = Cart['cartType'];

/**
 * An item selected for return. Staff choose the items, quantities, reasons and restocking in POS, so extensions can only read them.
 * @publicDocs
 */
export interface ReturnLineItem {
  /**
   * Identifies the returned item.
   */
  uuid: string;
  /**
   * The ID of the original order line item.
   */
  orderLineItemId: number;
  /**
   * The quantity selected for return.
   */
  quantity: number;
  /**
   * The return reason, if one is selected.
   */
  returnReason?: ReturnReason;
  /**
   * The note for the return reason. Empty when there's no note.
   */
  returnReasonNote: string;
  /**
   * Whether the item will be restocked.
   */
  shouldRestock: boolean;
  /**
   * Whether the item can be restocked.
   */
  canRestock: boolean;
  /**
   * The original order line item. Its `quantity` is the quantity originally ordered, when POS knows it. Its `price` already includes the line's discounts, except discount codes, and `discounts` lists them all.
   */
  lineItem: Omit<LineItem, 'quantity'> & {quantity?: number};
}

/**
 * A return reason from Shopify's return reason library.
 * @publicDocs
 */
export interface ReturnReason {
  /**
   * The ID of the return reason.
   */
  id: number;
  /**
   * The display name of the return reason.
   */
  name: string;
}

/**
 * The name of a Cart API method that changes the cart, such as `addLineItem`.
 * @publicDocs
 */
export type CartCapabilityMethod = keyof MutableCartApiContent;

/**
 * Whether each Cart API method that changes the cart is available, by method name.
 * @publicDocs
 */
export type CartCapabilities = {
  [Method in CartCapabilityMethod]: CartMethodCapability;
};

/**
 * Whether a Cart API method is available. When it isn't, `reason` says why. An available method can still fail, for example with invalid input.
 * @publicDocs
 */
export type CartMethodCapability =
  | {
      /** The method is available. */
      isAvailable: true;
    }
  | {
      /** The method isn't available. */
      isAvailable: false;
      /** Why the method isn't available. */
      reason: CartCapabilityReason;
    };

/**
 * Why a Cart API method isn't available.
 *
 * - `'POS_OUTDATED'`: The method needs a newer POS version.
 * - `'UNSUPPORTED_IN_CART'`: This type of cart doesn't support the method, such as `bulkCartUpdate` in a return.
 * - `'ORDER_NOT_EXCHANGEABLE'`: The original order can't be exchanged.
 * - `'CART_LOCKED'`: POS has locked this change, for example while it processes a payment or refund.
 * - `'UNKNOWN'`: Any other reason.
 * @publicDocs
 */
export type CartCapabilityReason =
  | 'POS_OUTDATED'
  | 'UNSUPPORTED_IN_CART'
  | 'ORDER_NOT_EXCHANGEABLE'
  | 'CART_LOCKED'
  | 'UNKNOWN';

/**
 * Specifies the parameters for updating cart information. Includes options for modifying customer data, notes, references, and other cart-level metadata.
 * @publicDocs
 */
export interface CartUpdateInput {
  /**
   * The cart note to set during bulk update. Replaces existing note or sets new note if none exists. Set to `undefined` to remove current note.
   */
  note?: string;
  /**
   * The cart-level discount to apply during bulk update. Replaces existing cart discount. Set to `undefined` to remove current discount.
   */
  cartDiscount?: Discount;
  /**
   * An array of cart-level discounts to apply during bulk update. Replaces all existing cart discounts with the provided array.
   */
  cartDiscounts: Discount[];
  /**
   * The customer to associate with the cart during bulk update. Replaces existing customer or converts guest cart to customer cart.
   */
  customer?: Customer;
  /**
   * An array of line items to set during bulk update. Completely replaces existing cart contents—removes all current items and adds the provided ones.
   *
   * Metafields aren't part of this input. A line item whose `uuid` is in the input keeps its metafields, and a line item left out of the input is removed with its metafields. To change metafields, use `shopify.applyMetafieldChange()`.
   */
  lineItems: LineItem[];
  /**
   * The custom key-value properties to apply to the line item. Merged with existing properties—duplicate keys overwrite existing values.
   */
  properties: Record<string, string>;
}

/**
 * Represents basic customer identification information. Contains the customer ID for linking to detailed customer data and enabling customer-specific features.
 * @publicDocs
 */
export interface Customer {
  /**
   * The unique numeric identifier for the customer in Shopify's system. This ID is consistent across all Shopify systems and APIs. Used to link this customer reference to the full customer record with complete profile information. Commonly used for customer lookups, applying customer-specific pricing or discounts, linking orders to customer accounts, or integrating with customer management systems.
   */
  id: number;
}

/**
 * Represents an individual item in the shopping cart. Contains product information, pricing, quantity, discounts, and customization details for a single cart entry.
 * @publicDocs
 */
export interface LineItem {
  /**
   * The unique identifier for this line item within the cart. Use for line item-specific operations like updates, removals, or property modifications.
   */
  uuid: string;
  /**
   * The unit price of the line item. Returns 'undefined' for custom sales without set prices. Use for pricing calculations and displays.
   */
  price?: number;
  /**
   * The quantity of this item in the cart. Always a positive integer. Use for quantity displays, calculations, and inventory management.
   */
  quantity: number;
  /**
   * The display title of the line item. Returns 'undefined' for items without titles. Use for customer-facing displays and cart item identification.
   */
  title?: string;
  /**
   * The product variant 'ID' this line item represents. Returns 'undefined' for custom sales or non-variant items. Use for variant-specific operations and product details.
   */
  variantId?: number;
  /**
   * The product 'ID' this line item represents. Returns 'undefined' for custom sales or non-product items. Use for product-specific operations and linking to product details.
   */
  productId?: number;
  /**
   * An array of discounts applied to this line item. Empty array if no discounts are active. Use for displaying line item savings and discount details.
   */
  discounts: Discount[];
  /**
   * An array of discount allocations applied to this line item, providing detailed breakdown of how discounts are distributed. Returns 'undefined' if no allocations exist. Use for enhanced discount tracking and reporting.
   */
  discountAllocations?: DiscountAllocation[];
  /**
   * Determines whether this line item is subject to tax calculations. Use for tax computation, compliance, and pricing displays.
   */
  taxable: boolean;
  /**
   * An array of tax lines applied to this line item, containing tax amounts and rates. Use for detailed tax reporting and compliance.
   */
  taxLines: TaxLine[];
  /**
   * The Stock Keeping Unit (SKU) identifier for this line item. Returns 'undefined' if no SKU is configured. Use for inventory tracking and product identification.
   */
  sku?: string;
  /**
   * The vendor or brand name for this line item. Returns 'undefined' if no vendor is set. Use for vendor-specific displays and organization.
   */
  vendor?: string;
  /**
   * The custom key-value properties attached to this line item. Empty object if no properties are set. Use for metadata, customization options, or integration data.
   */
  properties: {[key: string]: string};
  /**
   * Determines whether this line item is a gift card. Gift cards have special handling requirements and business logic. Use for implementing gift card-specific workflows.
   */
  isGiftCard: boolean;
  /**
   * The staff member 'ID' attributed to this line item. Returns 'undefined' if no staff attribution is set. Use for commission tracking and performance analytics.
   */
  attributedUserId?: number;
  /**
   * Determines whether this line item requires a selling plan (subscription) to be purchased. Returns 'undefined' if selling plan information is unavailable. Use for implementing subscription-based product handling.
   */
  requiresSellingPlan?: boolean;
  /**
   * Determines whether this line item has selling plan groups (subscription options) available. Returns 'undefined' if selling plan information is unavailable. Use for displaying subscription options.
   */
  hasSellingPlanGroups?: boolean;
  /**
   * The currently selected selling plan for this line item. Returns 'undefined' if no selling plan is applied. Contains selling plan details including 'ID', name, and delivery intervals. Use for subscription management and recurring purchase functionality.
   */
  sellingPlan?: SellingPlan;
  /**
   * Bundle components for this line item. Only present for [product bundles](/docs/apps/build/product-merchandising/bundles). Each component represents an individual item within the bundle with its own tax information.
   */
  components?: LineItemComponent[];
}

/**
 * A line item in the cart, with its [metafields](https://shopify.dev/docs/apps/build/custom-data/metafields).
 * @publicDocs
 */
export interface CartLineItem extends LineItem {
  /**
   * The line item's metafields. Set them with `shopify.applyMetafieldChange()` or with the `metafields` option of `addLineItem`, which are only available on the targets that have the Cart API. Targets with a read-only cart, such as `pos.app.ready.data`, can read metafields here but can't change them.
   *
   * Lists the metafields in shared namespaces, such as `custom`, and the metafields in the reserved namespace of the app that owns the extension. Metafields in other apps' reserved namespaces aren't included. A line item keeps its metafields when its quantity changes, and two line items with the same variant but different metafields are never merged.
   *
   * Only available on API version `2027-01` and later, on POS version 12.0.0 and later.
   */
  metafields: CartMetafield[];
}

/**
 * Represents a component of a [product bundle](/docs/apps/build/product-merchandising/bundles) line item. Bundle components contain the individual items that make up a bundle, each with their own pricing and tax information.
 * @publicDocs
 */
export interface LineItemComponent {
  /**
   * The display name for the custom sale item. Appears on receipts and in cart displays. Should be descriptive and customer-friendly.
   */
  title?: string;
  /**
   * The quantity of the custom sale item. Must be a positive integer. Use for quantity-based pricing and inventory management.
   */
  quantity: number;
  /**
   * The price for the custom sale item as currency string. Must be a valid positive amount. Use for non-catalog items and custom pricing.
   */
  price?: number;
  /**
   * Determines whether the custom sale item is taxable. Set to `true` to apply tax calculations, `false` to exempt from taxes.
   */
  taxable: boolean;
  /**
   * An array of tax lines applied to this component.
   */
  taxLines: TaxLine[];
  /**
   * An array of discount allocations applied to this component, providing a detailed breakdown of how discounts are distributed across bundle components. Returns `undefined` if no allocations exist.
   */
  discountAllocations?: DiscountAllocation[];
  /**
   * The unique numeric identifier for the product variant this component represents, if applicable.
   */
  variantId?: number;
  /**
   * The unique numeric identifier for the product this component represents, if applicable.
   */
  productId?: number;
}

/**
 * Represents a selling plan (subscription) associated with a line item, containing delivery schedule and plan identification details.
 * @publicDocs
 */
export interface SellingPlan {
  /**
   * The unique identifier of the selling plan.
   */
  id: number;
  /**
   * The name of the POS device.
   */
  name: string;
  /**
   * The fingerprint of the applied selling plan within this cart session. Provided by POS. Not available during refund / exchanges.
   */
  digest?: string;
  /**
   * The interval of the selling plan. (DAY, WEEK, MONTH, YEAR).
   */
  deliveryInterval?: string;
  /**
   * The number of intervals between deliveries.
   */
  deliveryIntervalCount?: number;
}

/**
 * Represents a discount applied to a cart or transaction, including amount and description.
 * @publicDocs
 */
export interface Discount {
  /**
   * The discount value to apply. For `'Percentage'` type, this represents the percentage value (For example, "10" for 10% off). For `'FixedAmount'` type, this represents the fixed monetary amount to deduct from the line item price. Commonly used for discount calculations and displaying the discount value to merchants.
   */
  amount: number;
  /**
   * The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code associated with the location currently active on POS.
   */
  currency?: string;
  /**
   * A human-readable description of the discount shown to merchants and customers. This typically includes the discount name, promotion details, or discount code (for example, "SUMMER2024", "10% off entire order", "Buy 2 Get 1 Free"). Returns `undefined` when no description is provided.
   */
  discountDescription?: string;
  /**
   * The [discount type](https://help.shopify.com/en/manual/discounts/discount-types) applied to this line item. Can be either `'Percentage'` for percentage-based discounts or `'FixedAmount'` for fixed monetary amount discounts. This determines how the discount amount is calculated and displayed.
   */
  type?: string;
}

/**
 * Optional configuration for `addLineItem`. Lets a single call create a line item and decorate it with metafields or line-item properties, avoiding the extra native call and cart sync of a separate `shopify.applyMetafieldChange()` or `addLineItemProperties` call.
 * @publicDocs
 */
export interface AddLineItemOptions {
  /**
   * Custom key-value properties to attach to the newly created line item. Equivalent to calling `addLineItemProperties` with the returned `UUID`, but applied in the same operation.
   */
  properties?: Record<string, string>;

  /**
   * [Metafields](https://shopify.dev/docs/apps/build/custom-data/metafields) to set on the newly created line item, at most 25. Equivalent to calling `shopify.applyMetafieldChange()` with an `updateCartLineMetafield` change for each metafield, but applied in the same operation, with the same rules (see `applyMetafieldChange()`). A metafield without a `namespace` uses the app-reserved namespace (`$app`) of the app that owns the extension.
   *
   * POS shows each metafield under the new line item in the cart, as `key: value`, unless its key starts with `_` or its value is empty. See `applyMetafieldChange()`.
   *
   * If a metafield is invalid, the line item isn't added and `addLineItem` throws.
   *
   * A line item never merges with a line item of the same variant that has other metafields: `addLineItem` then adds a new line item.
   *
   * Only available on API version `2027-01` and later, on POS version 12.0.0 and later.
   */
  metafields?: MetafieldInput[];
}

/**
 * Specifies the parameters for adding custom properties to line items. Properties are key-value pairs used for storing metadata, tracking information, or integration data.
 * @publicDocs
 */
export interface SetLineItemPropertiesInput {
  /**
   * The target line item `UUID` for selling plan assignment. Must match an existing line item in the cart.
   */
  lineItemUuid: string;
  /**
   * The custom key-value properties to apply to the line item. Merged with existing properties—duplicate keys overwrite existing values.
   */
  properties: Record<string, string>;
}

/**
 * Specifies the parameters for applying discounts to individual line items. Includes the discount type, value, and reason for audit and reporting purposes.
 * @publicDocs
 */
export interface SetLineItemDiscountInput {
  /**
   * The target line item `UUID` for selling plan assignment. Must match an existing line item in the cart.
   */
  lineItemUuid: string;
  /**
   * The discount details to apply to the line item. Contains title, type (`'Percentage'` or `'FixedAmount'`), and amount value.
   */
  lineItemDiscount: LineItemDiscount;
}

/**
 * Represents a discount applied to an individual line item in the cart.
 * @publicDocs
 */
export interface LineItemDiscount {
  /**
   * The display name for the custom sale item. Appears on receipts and in cart displays. Should be descriptive and customer-friendly.
   */
  title: string;
  /**
   * The discount type.
   */
  type: 'Percentage' | 'FixedAmount';
  /**
   * The percentage or fixed amount for the discount.
   */
  amount: string;
}

/**
 * Represents a custom sale item that is not associated with a product in the catalog. Includes pricing, taxation, and descriptive information for manually created line items.
 * @publicDocs
 */
export interface CustomSale {
  /**
   * The quantity of the custom sale item. Must be a positive integer. Use for quantity-based pricing and inventory management.
   */
  quantity: number;
  /**
   * The display name for the custom sale item. Appears on receipts and in cart displays. Should be descriptive and customer-friendly.
   */
  title: string;
  /**
   * The price for the custom sale item as currency string. Must be a valid positive amount. Use for non-catalog items and custom pricing.
   */
  price: string;
  /**
   * Determines whether the custom sale item is taxable. Set to `true` to apply tax calculations, `false` to exempt from taxes.
   */
  taxable: boolean;
}

/**
 * Represents physical address information for customer shipping and billing. Contains standard address fields including street, city, region, postal code, and country data.
 * @publicDocs
 */
export interface Address {
  /**
   * The primary street address line. Required for most shipping and billing operations. Should contain street number and name.
   */
  address1?: string;
  /**
   * The secondary address line for apartment, suite, or unit information. Optional field for additional address details.
   */
  address2?: string;
  /**
   * The city name for the address. Required for shipping calculations and location-based services.
   */
  city?: string;
  /**
   * The company name associated with the address. Optional field for business customers and B2B transactions.
   */
  company?: string;
  /**
   * The first name for the address contact. Used for personalized shipping labels and customer communication.
   */
  firstName?: string;
  /**
   * The last name for the address contact. Required for complete customer identification and shipping labels.
   */
  lastName?: string;
  /**
   * The phone number for the address contact. Used for delivery notifications, shipping updates, and customer communication.
   */
  phone?: string;
  /**
   * The province or state name for the address. Required for regional shipping rates and tax calculations.
   */
  province?: string;
  /**
   * The country name for the address. Required for international shipping, tax calculations, and compliance.
   */
  country?: string;
  /**
   * The postal or ZIP code for the address. Required for accurate shipping rates and location-based services.
   */
  zip?: string;
  /**
   * The full name for the address contact. Use when first and last names are combined or unavailable as separate fields.
   */
  name?: string;
  /**
   * The standardized province or state code. Use for precise regional identification and automated shipping calculations.
   */
  provinceCode?: string;
  /**
   * The standardized country code (ISO format). Use for precise country identification and international shipping operations.
   */
  countryCode?: CountryCode;
}

/**
 * Specifies the parameters for assigning selling plans to line items. Used to add subscription or purchase option configurations to products.
 * @publicDocs
 */
export interface SetLineItemSellingPlanInput {
  /**
   * The target line item `UUID` for selling plan assignment. Must match an existing line item in the cart.
   */
  lineItemUuid: string;
  /**
   * The selling plan `ID` to apply to the line item. Must be a valid selling plan available for the product.
   */
  sellingPlanId: number;
  /**
   * The selling plan name for display purposes. Required for proper selling plan display in the cart.
   */
  sellingPlanName?: string;
}
