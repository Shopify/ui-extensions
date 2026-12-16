// Generated from the POS extension contracts. Do not edit.

import type {ExtensionTarget} from './extension-targets';

export type {ExtensionTarget};

/**
 * Child elements placed in a named slot of a component, with `slot="<name>"`.
 */
export type Slot = unknown;

/**
 * The metafields of `AddLineItemOptions`. The host reads the list as the extension gives it, and answers an error that names the first value that is not valid.
 */
export type AddLineItemMetafields = MetafieldInput[];

/**
 * Optional configuration for `addLineItem`. Lets a single call create a line item and decorate it with metafields or line-item properties, avoiding the extra native call and cart sync of a separate `shopify.applyMetafieldChange()` or `addLineItemProperties` call.
 */
export interface AddLineItemOptions {
  /**
   * Custom key-value properties to attach to the newly created line item. Equivalent to calling `addLineItemProperties` with the returned `UUID`, but applied in the same operation.
   */
  properties?: Record<string, string>;
  /**
   * [Metafields](/docs/apps/build/custom-data/metafields) to set on the newly created line item, at most 25. Equivalent to calling `shopify.applyMetafieldChange()` with an `updateCartLineMetafield` change for each metafield, but applied in the same operation, with the same rules (see `shopify.applyMetafieldChange()`). A metafield without a `namespace` uses the app-reserved namespace (`$app`) of the app that owns the extension.
   *
   * POS shows each metafield under the new line item in the cart, as `key: value`, unless its key starts with `_` or its value is empty.
   *
   * If a metafield is invalid, the line item isn't added and `addLineItem` throws.
   *
   * A line item never merges with a line item of the same variant that has different metafields: `addLineItem` then adds a new line item.
   *
   * Only available on API version `2027-01` and later, on POS version 12.0.0 and later.
   */
  metafields?: AddLineItemMetafields;
}

/**
 * Represents physical address information for customer shipping and billing. Contains standard address fields including street, city, region, postal code, and country data.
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
   * The full name for the address contact. Use when first and last names are combined or unavailable as separate fields.
   */
  name?: string;
  /**
   * The phone number for the address contact. Used for delivery notifications, shipping updates, and customer communication.
   */
  phone?: string;
  /**
   * The standardized province or state code. Use for precise regional identification and automated shipping calculations.
   */
  provinceCode?: string;
  /**
   * The postal or ZIP code for the address. Required for accurate shipping rates and location-based services.
   */
  zip?: string;
  /**
   * The standardized country code (ISO format) of the address. Required: it identifies the country for shipping, tax calculations, and compliance.
   */
  countryCode: CountryCode;
}

/**
 * Options for distributing and aligning content along the cross axis.
 */
export type AlignContentKeyword = 'normal' | 'baseline' | 'first baseline' | 'last baseline' | 'space-between' | 'space-around' | 'space-evenly' | 'stretch' | 'unsafe center' | 'unsafe start' | 'unsafe end' | 'safe center' | 'safe start' | 'safe end' | 'center' | 'start' | 'end';

/**
 * Options for aligning children along the cross axis.
 */
export type AlignItemsKeyword = 'normal' | 'stretch' | 'baseline' | 'first baseline' | 'last baseline' | 'unsafe center' | 'unsafe start' | 'unsafe end' | 'safe center' | 'safe start' | 'safe end' | 'center' | 'start' | 'end';

/**
 * The API version configured for a POS UI extension.
 */
export type ApiVersion = '2023-04' | '2023-07' | '2023-10' | '2024-01' | '2024-04' | '2024-07' | '2024-10' | '2025-01' | '2025-04' | 'unstable' | '2025-07' | '2025-10' | '2026-01' | '2026-04' | '2026-07' | '2026-10' | '2027-01';

/**
 * The result of `applyMetafieldChange()`: one result for one change, and one result for each change, in the same order, for a list of changes.
 */
export type ApplyMetafieldChangeResult = MetafieldChangeResult | MetafieldChangeResult[];

/**
 * A staff member ID, or `undefined` to clear the attribution.
 */
export type AttributedStaffId = number | undefined;

export interface BadgeProps {
  /**
   * A unique identifier for the element.
   */
  id?: string;
  /**
   * Determines the visual appearance and semantic meaning of the badge. Badges rely on the tone system for semantic meaning, so using custom styling may not clearly convey meaning to merchants. Available options:
   * - `'auto'` - Lets the system automatically choose the appropriate tone based on context.
   * - `'neutral'` - Gray styling for general status information that doesn't require emphasis.
   * - `'info'` - Blue styling for informational content and neutral updates.
   * - `'success'` - Green styling for positive states, completed actions, and successful operations.
   * - `'caution'` - Yellow styling for situations that need attention but aren't urgent.
   * - `'warning'` - Orange styling for important notices that require merchant awareness.
   * - `'critical'` - Red styling for errors, failures, and urgent issues requiring immediate action.
   * @default 'auto'
   */
  tone?: BadgeTone;
}

/**
 * The tones supported by the Badge component.
 */
export type BadgeTone = 'auto' | 'neutral' | 'info' | 'success' | 'warning' | 'critical' | 'caution';

export interface BannerProps {
  /**
   * The title of the banner.
   * @default ''
   */
  heading?: string;
  /**
   * Controls whether the banner is visible or hidden. When set to `true`, the banner will be hidden from view. Use this to programmatically show or hide banners based on application state. Default is `false`.
   * @default false
   */
  hidden?: boolean;
  /**
   * A unique identifier for the element.
   */
  id?: string;
  /**
   * The primary action element displayed within the banner, typically a button. Use this slot to provide interactive elements that allow users to respond to the banner's message, such as "Dismiss," "Learn More," or "Retry" buttons.
   */
  primaryAction?: Slot;
  /**
   * Sets the visual appearance of the banner. The tone determines the color scheme. Available options:
   *
   * - `'auto'` - Lets the system automatically choose the appropriate tone based on context.
   * - `'success'` - Green styling for positive outcomes and successful operations.
   * - `'info'` - Blue styling for general information and neutral updates.
   * - `'warning'` - Orange styling for important notices that require attention.
   * - `'critical'` - Red styling for errors and urgent issues requiring immediate action.
   * @default 'auto'
   */
  tone?: BannerTone;
}

/**
 * The tones supported by the Banner component.
 */
export type BannerTone = 'auto' | 'success' | 'info' | 'warning' | 'critical';

/**
 * The border-radius scale, including the maximum radius and no radius.
 */
export type BorderRadiusKeyword = 'small-500' | 'small-400' | 'small-300' | 'small-200' | 'small-100' | 'small' | 'base' | 'large' | 'large-100' | 'large-200' | 'large-300' | 'large-400' | 'large-500' | 'max' | 'none';

/**
 * Corner radius: one to four radius values, in [1-to-4-value syntax](https://developer.mozilla.org/en-US/docs/Web/CSS/Shorthand_properties#edges_of_a_box) order.
 */
export type BorderRadiusShorthand = BorderRadiusKeyword | `${BorderRadiusKeyword} ${BorderRadiusKeyword}` | `${BorderRadiusKeyword} ${BorderRadiusKeyword} ${BorderRadiusKeyword}` | `${BorderRadiusKeyword} ${BorderRadiusKeyword} ${BorderRadiusKeyword} ${BorderRadiusKeyword}`;

export interface BoxProps {
  /**
   * The block size of the container. Auto automatically sizes based on the container's children.
   * @default 'auto'
   */
  blockSize?: SizeUnitsOrAuto;
  /**
   * A unique identifier for the element used for targeting with CSS, JavaScript, or accessibility features.
   */
  id?: string;
  /**
   * The inline size of the container. Auto automatically sizes based on the container's children.
   * @default 'auto'
   */
  inlineSize?: SizeUnitsOrAuto;
  /**
   * The maximum block size constraint for the container.
   * @default 'none'
   */
  maxBlockSize?: SizeUnitsOrNone;
  /**
   * The maximum inline size constraint for the container.
   * @default 'none'
   */
  maxInlineSize?: SizeUnitsOrNone;
  /**
   * The minimum block size constraint for the container.
   * @default '0'
   */
  minBlockSize?: SizeUnits;
  /**
   * The minimum inline size constraint for the container.
   * @default '0'
   */
  minInlineSize?: SizeUnits;
  /**
   * The padding applied to all edges of the container. Supports [1-to-4-value syntax](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Cascade/Shorthand_properties#edges_of_a_box) using flow-relative values in the order:
   *
   * - 4 values: `block-start inline-end block-end inline-start`
   * - 3 values: `block-start inline block-end`
   * - 2 values: `block inline`
   *
   * For example:
   *
   * - `large` means block-start, inline-end, block-end and inline-start paddings are `large`.
   * - `large none` means block-start and block-end paddings are `large`, inline-start and inline-end paddings are `none`.
   * - `large none large` means block-start padding is `large`, inline-end padding is `none`, block-end padding is `large` and inline-start padding is `none`.
   * - `large none large small` means block-start padding is `large`, inline-end padding is `none`, block-end padding is `large` and inline-start padding is `small`.
   *
   * An `auto` value inherits the default padding from the closest container that has removed its usual padding.
   * @default 'none'
   */
  padding?: PaddingShorthand;
  /**
   * The block-axis padding for the container. Overrides the block value of the `padding` property.
   * @default ''
   */
  paddingBlock?: PaddingAxisShorthand;
  /**
   * The block-end padding for the container. Overrides the block-end value of the `paddingBlock` property.
   * @default ''
   */
  paddingBlockEnd?: PaddingKeywordOrEmpty;
  /**
   * The block-start padding for the container. Overrides the block-start value of the `paddingBlock` property.
   * @default ''
   */
  paddingBlockStart?: PaddingKeywordOrEmpty;
  /**
   * The inline-axis padding for the container. Supports two-value syntax where `large none` sets inline-start to `large` and inline-end to `none`. Overrides the inline value of the `padding` property.
   * @default ''
   */
  paddingInline?: PaddingAxisShorthand;
  /**
   * The inline-end padding for the container. Overrides the inline-end value of the `paddingInline` property.
   * @default ''
   */
  paddingInlineEnd?: PaddingKeywordOrEmpty;
  /**
   * The inline-start padding for the container. Overrides the inline-start value of the `paddingInline` property.
   * @default ''
   */
  paddingInlineStart?: PaddingKeywordOrEmpty;
}

/**
 * The action commands supported by the Button component.
 */
export type ButtonCommand = '--auto' | '--show' | '--hide' | '--toggle';

export interface ButtonProps {
  /**
   * Sets the action the `commandFor` should take when this clickable is activated:
   * - `--auto`: A default action for the target component
   * - `--show`: Shows the target component
   * - `--hide`: Hides the target component
   * - `--toggle`: Toggles the target component
   */
  command?: ButtonCommand;
  /**
   * The ID of the component to control when this component is activated. Pair with the `command` property to specify what action to perform on the target component. Learn more about the [`commandFor` attribute](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/button#commandfor).
   */
  commandFor?: string;
  /**
   * Disables the button meaning it cannot be clicked or receive focus.
   * @default false
   */
  disabled?: boolean;
  /**
   * A unique identifier for the element.
   */
  id?: string;
  /**
   * Replaces content with a loading indicator while a background action is being performed.
   *
   * This also disables the button.
   * @default false
   */
  loading?: boolean;
  /**
   * An event that's called when the button is activated.
   */
  onClick?: (event: CallbackEvent<'s-button'>) => void;
  /**
   * Sets the tone of the button, based on the intention of the information being conveyed.
   *
   * - `'auto'` - Automatically determines the appropriate tone based on context.
   * - `'neutral'` - The standard tone for general actions and interactions.
   * - `'caution'` - Indicates actions that require careful consideration.
   * - `'warning'` - Alerts users to potential issues or important information.
   * - `'critical'` - Used for destructive actions like deleting or removing content.
   * @default 'auto'
   */
  tone?: ButtonTone;
  /**
   * Changes the visual appearance of the button.
   * - `auto`: Automatically determines the button variant based on its context.
   * - `primary`: Creates a prominent call-to-action button with high visual emphasis for the most important action on a screen.
   * - `secondary`: Provides a less prominent button appearance for supporting actions and secondary interactions.
   * @default 'auto'
   */
  variant?: ButtonVariant;
}

/**
 * The tones supported by the Button component.
 */
export type ButtonTone = 'auto' | 'critical' | 'neutral' | 'warning' | 'caution';

/**
 * The variants supported by the Button component.
 */
export type ButtonVariant = 'auto' | 'primary' | 'secondary';

/**
 * Represents the event object passed to callback functions when interactive events occur. Contains metadata about the event, including the target element, event phase, and propagation behavior.
 *
 * `T` is the tag of the component whose handler receives the event: `currentTarget` and `target` are that component's element when its component file is loaded, and `HTMLElement` otherwise.
 */
export interface CallbackEvent<T extends string> {
  /**
   * The element that the event listener is attached to.
   */
  currentTarget: T extends keyof HTMLElementTagNameMap ? HTMLElementTagNameMap[T] : HTMLElement;
  /**
   * Whether the event bubbles up through the DOM tree.
   */
  bubbles?: boolean;
  /**
   * Whether the event can be canceled.
   */
  cancelable?: boolean;
  /**
   * Whether the event will trigger listeners outside of a shadow root.
   */
  composed?: boolean;
  /**
   * Additional data associated with the event.
   */
  detail?: any;
  /**
   * The current phase of the event flow.
   */
  eventPhase: number;
  /**
   * The element that triggered the event.
   */
  target: (T extends keyof HTMLElementTagNameMap ? HTMLElementTagNameMap[T] : HTMLElement) | null;
}

/**
 * The camera that will be active when the camera interface first opens.
 */
export type CameraFacingMode = 'user' | 'environment';

/**
 * Specifies configuration options for capturing photos using the device camera.
 */
export interface CameraMediaOptions {
  /**
   * The camera that will be active when the camera interface first opens.
   * - `'user'`: The front-facing camera
   * - `'environment'`: The rear-facing camera
   * @default 'environment'
   */
  facingMode?: CameraFacingMode;
  /**
   * The maximum height (1 to 1920) of the image in pixels. Resizes the image to this height if it is larger.
   * @default 1080
   */
  maxHeight?: number;
  /**
   * The maximum width (1 to 1920) of the image in pixels. Resizes the image to this width if it is larger.
   * @default 1080
   */
  maxWidth?: number;
  /**
   * The quality of the image returned.
   * Percentile value between 0 (lowest quality/highest compression) and 1 (highest quality/lowest compression).
   * @default 0.9
   */
  quality?: number;
}

/**
 * Represents the captured image and associated metadata returned by `shopify.camera.takePhoto()`.
 */
export interface CameraMediaResponse {
  /**
   * The image data as base64 string.
   */
  base64: string;
  /**
   * The file size of the image in bytes.
   */
  fileSize: number;
  /**
   * The height of the image in pixels.
   */
  height: number;
  /**
   * The MIME type of the image.
   */
  type: string;
  /**
   * The width of the image in pixels.
   */
  width: number;
}

/**
 * Represents the shopping cart state, including line items, pricing, customer information, and applied discounts. Provides comprehensive access to all cart data and operations.
 */
export interface Cart {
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
   * The final total amount including all items, taxes, and discounts, formatted as a currency string.
   */
  grandTotal: string;
  /**
   * The cart note to set during bulk update. Replaces existing note or sets new note if none exists. Set to `undefined` to remove current note.
   */
  note?: string;
  /**
   * The custom key-value properties to apply to the line item. Merged with existing properties—duplicate keys overwrite existing values.
   */
  properties: Record<string, string>;
  /**
   * The subtotal amount of the cart before taxes and discounts, formatted as a currency string.
   */
  subtotal: string;
  /**
   * The total tax amount for the cart, formatted as a currency string.
   */
  taxTotal: string;
  /**
   * Indicates whether the cart is currently editable. An `undefined` value should be treated as `true` for backward compatibility. Use this to determine if cart modification operations are allowed.
   */
  editable?: boolean;
  /**
   * The ISO 4217 currency code for this cart.
   */
  currency: string;
  /**
   * Which Cart API methods are available right now. POS gives it only to an extension whose app is in POS's returns and exchanges pilot, else it's `undefined`.
   */
  capabilities?: CartCapabilities;
  /**
   * The kind of cart. POS gives it only to an extension whose app is in POS's returns and exchanges pilot, else it's `undefined`.
   */
  cartType?: CartType;
  /**
   * An array of line items to set during bulk update. Completely replaces existing cart contents—removes all current items and adds the provided ones.
   */
  lineItems: CartLineItem[];
  /**
   * The cart's [metafields](/docs/apps/build/custom-data/metafields). Extensions can read them here, but can't change them: `shopify.applyMetafieldChange()` returns an error for a cart change. To set a value, set it on a line item.
   *
   * Lists the metafields in shared namespaces, such as `custom`, and the metafields in the reserved namespace of the app that owns the extension. Metafields in other apps' reserved namespaces aren't included. Always empty in `'Return'` and `'Exchange'` carts, which can't have cart metafields.
   *
   * Only available on API version `2027-01` and later, on POS version 12.0.0 and later.
   */
  metafields: CartMetafield[];
  /**
   * The original order and the items selected for return. Only `'Return'` and `'Exchange'` carts have it.
   */
  return?: CartReturn;
}

/**
 * Whether each Cart API method that changes the cart is available, by method name.
 */
export interface CartCapabilities {
  /**
   * Whether `addAddress` is available.
   */
  addAddress: CartMethodCapability;
  /**
   * Whether `addCartCodeDiscount` is available.
   */
  addCartCodeDiscount: CartMethodCapability;
  /**
   * Whether `addCartProperties` is available.
   */
  addCartProperties: CartMethodCapability;
  /**
   * Whether `addCustomSale` is available.
   */
  addCustomSale: CartMethodCapability;
  /**
   * Whether `addLineItem` is available.
   */
  addLineItem: CartMethodCapability;
  /**
   * Whether `addLineItemProperties` is available.
   */
  addLineItemProperties: CartMethodCapability;
  /**
   * Whether `addLineItemSellingPlan` is available.
   */
  addLineItemSellingPlan: CartMethodCapability;
  /**
   * Whether `applyCartDiscount` is available.
   */
  applyCartDiscount: CartMethodCapability;
  /**
   * Whether `bulkAddLineItemProperties` is available.
   */
  bulkAddLineItemProperties: CartMethodCapability;
  /**
   * Whether `bulkCartUpdate` is available.
   */
  bulkCartUpdate: CartMethodCapability;
  /**
   * Whether `bulkSetLineItemDiscounts` is available.
   */
  bulkSetLineItemDiscounts: CartMethodCapability;
  /**
   * Whether `clearCart` is available.
   */
  clearCart: CartMethodCapability;
  /**
   * Whether `deleteAddress` is available.
   */
  deleteAddress: CartMethodCapability;
  /**
   * Whether `removeAllDiscounts` is available.
   */
  removeAllDiscounts: CartMethodCapability;
  /**
   * Whether `removeCartDiscount` is available.
   */
  removeCartDiscount: CartMethodCapability;
  /**
   * Whether `removeCartProperties` is available.
   */
  removeCartProperties: CartMethodCapability;
  /**
   * Whether `removeCustomer` is available.
   */
  removeCustomer: CartMethodCapability;
  /**
   * Whether `removeLineItem` is available.
   */
  removeLineItem: CartMethodCapability;
  /**
   * Whether `removeLineItemDiscount` is available.
   */
  removeLineItemDiscount: CartMethodCapability;
  /**
   * Whether `removeLineItemProperties` is available.
   */
  removeLineItemProperties: CartMethodCapability;
  /**
   * Whether `removeLineItemSellingPlan` is available.
   */
  removeLineItemSellingPlan: CartMethodCapability;
  /**
   * Whether `setAttributedStaff` is available.
   */
  setAttributedStaff: CartMethodCapability;
  /**
   * Whether `setAttributedStaffToLineItem` is available.
   */
  setAttributedStaffToLineItem: CartMethodCapability;
  /**
   * Whether `setCustomer` is available.
   */
  setCustomer: CartMethodCapability;
  /**
   * Whether `setLineItemDiscount` is available.
   */
  setLineItemDiscount: CartMethodCapability;
  /**
   * Whether `updateDefaultAddress` is available.
   */
  updateDefaultAddress: CartMethodCapability;
  /**
   * Whether `updateLineItemQuantity` is available.
   */
  updateLineItemQuantity: CartMethodCapability;
}

/**
 * Why a Cart API method isn't available.
 *
 * - `'POS_OUTDATED'`: The method needs a newer POS version.
 * - `'UNSUPPORTED_IN_CART'`: This type of cart doesn't support the method, such as `bulkCartUpdate` in a return.
 * - `'ORDER_NOT_EXCHANGEABLE'`: The original order can't be exchanged.
 * - `'CART_LOCKED'`: POS has locked this change, for example while it processes a payment or refund.
 * - `'UNKNOWN'`: Any other reason.
 */
export type CartCapabilityReason = 'POS_OUTDATED' | 'UNSUPPORTED_IN_CART' | 'ORDER_NOT_EXCHANGEABLE' | 'CART_LOCKED' | 'UNKNOWN';

/**
 * Defines the type of discount applied at the cart level. Specifies whether the discount is percentage-based, fixed amount, or discount code redemption.
 */
export type CartDiscountType = 'Percentage' | 'FixedAmount' | 'Code';

/**
 * A line item in the cart, with its [metafields](/docs/apps/build/custom-data/metafields).
 */
export interface CartLineItem {
  /**
   * The staff member 'ID' attributed to this line item. Returns 'undefined' if no staff attribution is set. Use for commission tracking and performance analytics.
   */
  attributedUserId?: number;
  /**
   * Bundle components for this line item. Only present for [product bundles](/docs/apps/build/product-merchandising/bundles). Each component represents an individual item within the bundle with its own tax information.
   */
  components?: LineItemComponent[];
  /**
   * An array of discount allocations applied to this line item, providing detailed breakdown of how discounts are distributed. Returns 'undefined' if no allocations exist. Use for enhanced discount tracking and reporting.
   */
  discountAllocations?: DiscountAllocation[];
  /**
   * An array of discounts applied to this line item. Empty array if no discounts are active. Use for displaying line item savings and discount details.
   */
  discounts: Discount[];
  /**
   * Determines whether this line item has selling plan groups (subscription options) available. Returns 'undefined' if selling plan information is unavailable. Use for displaying subscription options.
   */
  hasSellingPlanGroups?: boolean;
  /**
   * Determines whether this line item is a gift card. Gift cards have special handling requirements and business logic. Use for implementing gift card-specific workflows.
   */
  isGiftCard: boolean;
  /**
   * The line item's metafields. Set them with `shopify.applyMetafieldChange()` or with the `metafields` option of `addLineItem`, which are only available on the targets where `shopify.cart` can change the cart. Targets with a read-only cart, such as `pos.app.ready.data`, can read metafields here but can't change them.
   *
   * POS shows each metafield under the line item in the cart, as `key: value`, unless its key starts with `_` or its value is empty. See `shopify.applyMetafieldChange()`.
   *
   * Lists the metafields in shared namespaces, such as `custom`, and the metafields in the reserved namespace of the app that owns the extension. Metafields in other apps' reserved namespaces aren't included. A line item keeps its metafields when its quantity changes, and two line items with the same variant but different metafields are never merged.
   *
   * Only available on API version `2027-01` and later, on POS version 12.0.0 and later.
   */
  metafields: CartMetafield[];
  /**
   * The unit price of the line item. Returns 'undefined' for custom sales without set prices. Use for pricing calculations and displays.
   */
  price?: number;
  /**
   * The product 'ID' this line item represents. Returns 'undefined' for custom sales or non-product items. Use for product-specific operations and linking to product details.
   */
  productId?: number;
  /**
   * The custom key-value properties attached to this line item. Empty object if no properties are set. Use for metadata, customization options, or integration data.
   */
  properties: Record<string, string>;
  /**
   * The quantity of this item in the cart. Always a positive integer. Use for quantity displays, calculations, and inventory management.
   */
  quantity: number;
  /**
   * Determines whether this line item requires a selling plan (subscription) to be purchased. Returns 'undefined' if selling plan information is unavailable. Use for implementing subscription-based product handling.
   */
  requiresSellingPlan?: boolean;
  /**
   * The currently selected selling plan for this line item. Returns 'undefined' if no selling plan is applied. Contains selling plan details including 'ID', name, and delivery intervals. Use for subscription management and recurring purchase functionality.
   */
  sellingPlan?: SellingPlan;
  /**
   * The Stock Keeping Unit (SKU) identifier for this line item. Returns 'undefined' if no SKU is configured. Use for inventory tracking and product identification.
   */
  sku?: string;
  /**
   * An array of tax lines applied to this line item, containing tax amounts and rates. Use for detailed tax reporting and compliance.
   */
  taxLines: TaxLine[];
  /**
   * Determines whether this line item is subject to tax calculations. Use for tax computation, compliance, and pricing displays.
   */
  taxable: boolean;
  /**
   * The display title of the line item. Returns 'undefined' for items without titles. Use for customer-facing displays and cart item identification.
   */
  title?: string;
  /**
   * The unique identifier for this line item within the cart. Use for line item-specific operations like updates, removals, or property modifications.
   */
  uuid: string;
  /**
   * The product variant 'ID' this line item represents. Returns 'undefined' for custom sales or non-variant items. Use for variant-specific operations and product details.
   */
  variantId?: number;
  /**
   * The vendor or brand name for this line item. Returns 'undefined' if no vendor is set. Use for vendor-specific displays and organization.
   */
  vendor?: string;
}

/**
 * Targets one cart line item by its `uuid` from this event's `cart` snapshot,
 * for example `$.cart.lineItems['adfd6b06-4a24-4f5f-9f4b-ea21f4432dd4']`.
 */
export type CartLineItemTarget = `$.cart.lineItems['${string}']`;

/**
 * A [metafield](/docs/apps/build/custom-data/metafields) on the cart or on one of its line items.
 *
 * Extensions set line item metafields with `shopify.applyMetafieldChange()` or with the `metafields` option of `addLineItem`. Unlike line item properties, metafields are typed, belong to the app that set them when they use an app-reserved namespace, and can be copied to the order when it's created. See `shopify.applyMetafieldChange()` for the rules.
 */
export interface CartMetafield {
  /**
   * The key name of the metafield, such as `'gift_message'` or `'event_date'`. Together with `namespace`, this uniquely identifies the metafield on its owner (the cart or a line item).
   */
  key: string;
  /**
   * The namespace of the metafield, such as `'custom'`, or `'app--<app id>'` for the app-reserved namespace. A metafield read from the cart has the namespace that `$app` stands for, never `'$app'`. Together with `key`, this uniquely identifies the metafield on its owner (the cart or a line item).
   */
  namespace: string;
  /**
   * The metafield's [type name](/docs/apps/build/custom-data/metafields/list-of-data-types), such as `'single_line_text_field'`, `'date'`, or `'json'`.
   */
  type: string;
  /**
   * The value stored in the metafield, always as a string. For example, a `number_integer` metafield stores `'42'`, and a `json` metafield stores a JSON string.
   */
  value: string;
}

/**
 * Whether a Cart API method is available. When it isn't, `reason` says why. An available method can still fail, for example with invalid input.
 */
export interface CartMethodCapability {
  /**
   * Whether the method is available.
   */
  isAvailable: boolean;
  /**
   * Why the method isn't available. Only an unavailable method has it.
   */
  reason?: CartCapabilityReason;
}

/**
 * The original order and the items selected for return.
 */
export interface CartReturn {
  /**
   * The items selected for return.
   */
  lineItems: ReturnLineItem[];
  /**
   * The order that's being returned. Its `name` is empty when POS doesn't know it.
   */
  order: Order;
}

/**
 * Targets the whole cart rather than a specific line item.
 */
export type CartTarget = '$.cart';

/**
 * The kind of cart that a `Cart` represents.
 *
 * - `'Checkout'`: A regular sale.
 * - `'Return'`: A return. The returned items are in `cart.return.lineItems`.
 * - `'Exchange'`: A return with new items in exchange. The new items are in `cart.lineItems`.
 * - `'Unsupported'`: A POS flow that extensions don't support. Extensions can't change the cart and shouldn't rely on its contents.
 */
export type CartType = 'Checkout' | 'Return' | 'Exchange' | 'Unsupported';

/**
 * Specifies the parameters for updating cart information. Includes options for modifying customer data, notes, references, and other cart-level metadata.
 */
export interface CartUpdateInput {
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
   */
  lineItems: LineItem[];
  /**
   * The cart note to set during bulk update. Replaces existing note or sets new note if none exists. Set to `undefined` to remove current note.
   */
  note?: string;
  /**
   * The custom key-value properties to apply to the line item. Merged with existing properties—duplicate keys overwrite existing values.
   */
  properties: Record<string, string>;
}

/**
 * A target that a `cartvalidations` interceptor can use: the whole cart or
 * one cart line item.
 */
export type CartValidationTarget = CartTarget | CartLineItemTarget;

/**
 * The event a `cartvalidations` interceptor receives. Carries a snapshot of
 * the POS cart taken when the event was produced.
 */
export interface CartValidationsEvent {
  /**
   * A snapshot of the POS cart taken when the event was produced.
   */
  cart: Cart;
  /**
   * The event name, always `'cartvalidations'`.
   */
  type: CartValidationsEventKind;
}

/**
 * The data carried by a `cartvalidations` event.
 */
export interface CartValidationsEventData {
  /**
   * A snapshot of the POS cart taken when the event was produced.
   */
  cart: Cart;
}

/**
 * The name of the `cartvalidations` workflow.
 */
export type CartValidationsEventKind = 'cartvalidations';

/**
 * Dispatched when a cash tracking session is successfully closed via
 * reconciliation.
 */
export interface CashTrackingSessionCompleteEvent {
  /**
   * ISO 8601 timestamp when the session was closed.
   */
  closingTime: string;
  /**
   * The numeric identifier for the cash tracking session.
   */
  id: number;
  /**
   * ISO 8601 timestamp when the session was opened.
   */
  openingTime: string;
}

/**
 * Dispatched when a cash tracking session is opened.
 */
export interface CashTrackingSessionStartEvent {
  /**
   * The numeric identifier for the cash tracking session.
   */
  id: number;
  /**
   * ISO 8601 timestamp when the session was opened.
   */
  openingTime: string;
}

export interface ChoiceListProps {
  /**
   * A unique identifier for the element.
   */
  id?: string;
  /**
   * Whether multiple choices can be selected.
   * @default false
   */
  multiple?: boolean;
  /**
   * Called when the user changes a choice. Fires simultaneously with `onInput`.
   */
  onChange?: (event: CallbackEvent<'s-choice-list'>) => void;
  /**
   * Called when the user changes a choice. Fires simultaneously with `onChange`.
   */
  onInput?: (event: CallbackEvent<'s-choice-list'>) => void;
  /**
   * An array of the `value`s of the selected options.
   *
   * This is a convenience prop for setting the `selected` prop on child options.
   */
  values?: string[];
}

export interface ChoiceProps {
  /**
   * Disables the control, disallowing any interaction.
   * @default false
   */
  disabled?: boolean;
  /**
   * A unique identifier for the element.
   */
  id?: string;
  /**
   * Whether the control is active.
   * @default false
   */
  selected?: boolean;
  /**
   * The value used in form data when the control is checked.
   */
  value?: string;
}

export interface ClickableProps {
  /**
   * Disables the clickable, meaning it cannot be clicked or receive focus.
   *
   * In this state, onClick will not fire.
   * If the click event originates from a child element, the event will immediately stop propagating from this element.
   *
   * However, items within the clickable can still receive focus and be interacted with.
   *
   * This has no impact on the visual state by default,
   * but developers are encouraged to style the clickable accordingly.
   * @default false
   */
  disabled?: boolean;
  /**
   * A unique identifier for the element.
   */
  id?: string;
  /**
   * The callback when the element is activated.
   */
  onClick?: (event: CallbackEvent<'s-clickable'>) => void;
}

/**
 * Color intensity options for component styling.
 */
export type ColorKeyword = 'subdued' | 'base' | 'strong';

/**
 * Represents the current Internet connectivity status of the device. Indicates whether the device is connected or disconnected from the Internet.
 */
export interface ConnectivityState {
  /**
   * The Internet connection status of the POS device.
   */
  internetConnected: ConnectivityStateSeverity;
}

/**
 * The possible Internet connection states reported by the Connectivity API.
 */
export type ConnectivityStateSeverity = 'Connected' | 'Disconnected';

/**
 * The two-letter [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) country codes representing all countries and territories. These standard codes are used for addresses, shipping destinations, tax jurisdictions, and regional settings.
 */
export type CountryCode = 'AC' | 'AD' | 'AE' | 'AF' | 'AG' | 'AI' | 'AL' | 'AM' | 'AN' | 'AO' | 'AR' | 'AT' | 'AU' | 'AW' | 'AX' | 'AZ' | 'BA' | 'BB' | 'BD' | 'BE' | 'BF' | 'BG' | 'BH' | 'BI' | 'BJ' | 'BL' | 'BM' | 'BN' | 'BO' | 'BQ' | 'BR' | 'BS' | 'BT' | 'BV' | 'BW' | 'BY' | 'BZ' | 'CA' | 'CC' | 'CD' | 'CF' | 'CG' | 'CH' | 'CI' | 'CK' | 'CL' | 'CM' | 'CN' | 'CO' | 'CR' | 'CU' | 'CV' | 'CW' | 'CX' | 'CY' | 'CZ' | 'DE' | 'DJ' | 'DK' | 'DM' | 'DO' | 'DZ' | 'EC' | 'EE' | 'EG' | 'EH' | 'ER' | 'ES' | 'ET' | 'FI' | 'FJ' | 'FK' | 'FO' | 'FR' | 'GA' | 'GB' | 'GD' | 'GE' | 'GF' | 'GG' | 'GH' | 'GI' | 'GL' | 'GM' | 'GN' | 'GP' | 'GQ' | 'GR' | 'GS' | 'GT' | 'GW' | 'GY' | 'HK' | 'HM' | 'HN' | 'HR' | 'HT' | 'HU' | 'ID' | 'IE' | 'IL' | 'IM' | 'IN' | 'IO' | 'IQ' | 'IR' | 'IS' | 'IT' | 'JE' | 'JM' | 'JO' | 'JP' | 'KE' | 'KG' | 'KH' | 'KI' | 'KM' | 'KN' | 'KP' | 'KR' | 'KW' | 'KY' | 'KZ' | 'LA' | 'LB' | 'LC' | 'LI' | 'LK' | 'LR' | 'LS' | 'LT' | 'LU' | 'LV' | 'LY' | 'MA' | 'MC' | 'MD' | 'ME' | 'MF' | 'MG' | 'MK' | 'ML' | 'MM' | 'MN' | 'MO' | 'MQ' | 'MR' | 'MS' | 'MT' | 'MU' | 'MV' | 'MW' | 'MX' | 'MY' | 'MZ' | 'NA' | 'NC' | 'NE' | 'NF' | 'NG' | 'NI' | 'NL' | 'NO' | 'NP' | 'NR' | 'NU' | 'NZ' | 'OM' | 'PA' | 'PE' | 'PF' | 'PG' | 'PH' | 'PK' | 'PL' | 'PM' | 'PN' | 'PS' | 'PT' | 'PY' | 'QA' | 'RE' | 'RO' | 'RS' | 'RU' | 'RW' | 'SA' | 'SB' | 'SC' | 'SD' | 'SE' | 'SG' | 'SH' | 'SI' | 'SJ' | 'SK' | 'SL' | 'SM' | 'SN' | 'SO' | 'SR' | 'SS' | 'ST' | 'SV' | 'SX' | 'SY' | 'SZ' | 'TA' | 'TC' | 'TD' | 'TF' | 'TG' | 'TH' | 'TJ' | 'TK' | 'TL' | 'TM' | 'TN' | 'TO' | 'TR' | 'TT' | 'TV' | 'TW' | 'TZ' | 'UA' | 'UG' | 'UM' | 'US' | 'UY' | 'UZ' | 'VA' | 'VC' | 'VE' | 'VG' | 'VN' | 'VU' | 'WF' | 'WS' | 'XK' | 'YE' | 'YT' | 'ZA' | 'ZM' | 'ZW' | 'ZZ';

/**
 * An ISO 4217 currency code supported for POS locations.
 */
export type CurrencyCode = 'AED' | 'AFN' | 'ALL' | 'AMD' | 'ANG' | 'AOA' | 'ARS' | 'AUD' | 'AWG' | 'AZN' | 'BAM' | 'BBD' | 'BDT' | 'BGN' | 'BHD' | 'BIF' | 'BMD' | 'BND' | 'BOB' | 'BOV' | 'BRL' | 'BSD' | 'BTN' | 'BWP' | 'BYN' | 'BZD' | 'CAD' | 'CDF' | 'CHE' | 'CHF' | 'CHW' | 'CLF' | 'CLP' | 'CNY' | 'COP' | 'COU' | 'CRC' | 'CUC' | 'CUP' | 'CVE' | 'CZK' | 'DJF' | 'DKK' | 'DOP' | 'DZD' | 'EGP' | 'ERN' | 'ETB' | 'EUR' | 'FJD' | 'FKP' | 'GBP' | 'GEL' | 'GHS' | 'GIP' | 'GMD' | 'GNF' | 'GTQ' | 'GYD' | 'HKD' | 'HNL' | 'HRK' | 'HTG' | 'HUF' | 'IDR' | 'ILS' | 'INR' | 'IQD' | 'IRR' | 'ISK' | 'JMD' | 'JOD' | 'JPY' | 'KES' | 'KGS' | 'KHR' | 'KMF' | 'KPW' | 'KRW' | 'KWD' | 'KYD' | 'KZT' | 'LAK' | 'LBP' | 'LKR' | 'LRD' | 'LSL' | 'LYD' | 'MAD' | 'MDL' | 'MGA' | 'MKD' | 'MMK' | 'MNT' | 'MOP' | 'MRU' | 'MUR' | 'MVR' | 'MWK' | 'MXN' | 'MXV' | 'MYR' | 'MZN' | 'NAD' | 'NGN' | 'NIO' | 'NOK' | 'NPR' | 'NZD' | 'OMR' | 'PAB' | 'PEN' | 'PGK' | 'PHP' | 'PKR' | 'PLN' | 'PYG' | 'QAR' | 'RON' | 'RSD' | 'RUB' | 'RWF' | 'SAR' | 'SBD' | 'SCR' | 'SDG' | 'SEK' | 'SGD' | 'SHP' | 'SLL' | 'SOS' | 'SRD' | 'SSP' | 'STN' | 'SVC' | 'SYP' | 'SZL' | 'THB' | 'TJS' | 'TMT' | 'TND' | 'TOP' | 'TRY' | 'TTD' | 'TWD' | 'TZS' | 'UAH' | 'UGX' | 'USD' | 'USN' | 'UYI' | 'UYU' | 'UYW' | 'UZS' | 'VES' | 'VND' | 'VUV' | 'WST' | 'XAF' | 'XAG' | 'XAU' | 'XBA' | 'XBB' | 'XBC' | 'XBD' | 'XCD' | 'XDR' | 'XOF' | 'XPD' | 'XPF' | 'XPT' | 'XSU' | 'XTS' | 'XUA' | 'XXX' | 'YER' | 'ZAR' | 'ZMW' | 'ZWL';

/**
 * Represents a custom sale item that is not associated with a product in the catalog. Includes pricing, taxation, and descriptive information for manually created line items.
 */
export interface CustomSale {
  /**
   * The price for the custom sale item as currency string. Must be a valid positive amount. Use for non-catalog items and custom pricing.
   */
  price: string;
  /**
   * The quantity of the custom sale item. Must be a positive integer. Use for quantity-based pricing and inventory management.
   */
  quantity: number;
  /**
   * Determines whether the custom sale item is taxable. Set to `true` to apply tax calculations, `false` to exempt from taxes.
   */
  taxable: boolean;
  /**
   * The display name for the custom sale item. Appears on receipts and in cart displays. Should be descriptive and customer-friendly.
   */
  title: string;
}

/**
 * Represents basic customer identification information. Contains the customer ID for linking to detailed customer data and enabling customer-specific features.
 */
export interface Customer {
  /**
   * The unique numeric identifier for the customer in Shopify's system. This ID is consistent across all Shopify systems and APIs. Used to link this customer reference to the full customer record with complete profile information. Commonly used for customer lookups, applying customer-specific pricing or discounts, linking orders to customer accounts, or integrating with customer management systems.
   */
  id: number;
}

export interface DateFieldProps {
  /**
   * Additional text to provide context or guidance for the field.
   * This text is displayed along with the field and its label
   * to offer more information or instructions to the user.
   *
   * This will also be exposed to screen reader users.
   */
  details?: string;
  /**
   * Disables the field, disallowing any interaction.
   * @default false
   */
  disabled?: boolean;
  /**
   * Indicate an error to the user. The field will be given a specific stylistic treatment
   * to communicate problems that have to be resolved immediately.
   */
  error?: string;
  /**
   * A unique identifier for the element.
   */
  id?: string;
  /**
   * Content to use as the field label.
   */
  label?: string;
  /**
   * Called when the element loses focus.
   */
  onBlur?: (event: CallbackEvent<'s-date-field'>) => void;
  /**
   * Called after editing completes, typically on blur.
   */
  onChange?: (event: CallbackEvent<'s-date-field'>) => void;
  /**
   * Called when the element receives focus.
   */
  onFocus?: (event: CallbackEvent<'s-date-field'>) => void;
  /**
   * Called when the user makes any changes in the field.
   */
  onInput?: (event: CallbackEvent<'s-date-field'>) => void;
  /**
   * Whether the field needs a value. This requirement adds semantic value
   * to the field, but it will not cause an error to appear automatically.
   * If you want to present an error when this field is empty, you can do
   * so with the `error` property.
   * @default false
   */
  required?: boolean;
  /**
   * The current value for the field. If omitted, the field will be empty.
   */
  value?: string;
}

/**
 * Represents the properties for the DatePicker component.
 */
export interface DatePickerProps {
  /**
   * A unique identifier for the element.
   */
  id?: string;
  /**
   * Called when the date picker is dismissed or closed.
   */
  onBlur?: (event: CallbackEvent<'s-date-picker'>) => void;
  /**
   * Called when the user selects a date from the picker that is different from the current value.
   */
  onChange?: (event: CallbackEvent<'s-date-picker'>) => void;
  /**
   * Called when the date picker is revealed or opened.
   */
  onFocus?: (event: CallbackEvent<'s-date-picker'>) => void;
  /**
   * Called when the user selects a date from the picker.
   */
  onInput?: (event: CallbackEvent<'s-date-picker'>) => void;
  /**
   * Current selected value.
   *
   * The default means no date is selected.
   *
   * If the provided value is invalid, no date is selected.
   *
   * Otherwise:
   *
   * - If `type="single"`, this is a date in `YYYY-MM-DD` format.
   * - If `type="multiple"`, this is a comma-separated list of dates in `YYYY-MM-DD` format.
   * - If `type="range"`, this is a range in `YYYY-MM-DD--YYYY-MM-DD` format. The range is inclusive.
   * @default ''
   */
  value?: string;
}

export interface DateSpinnerProps {
  /**
   * A unique identifier for the element.
   */
  id?: string;
  /**
   * Called when the date spinner is dismissed or closed.
   */
  onBlur?: (event: CallbackEvent<'s-date-spinner'>) => void;
  /**
   * Called when the value changes. Only called when a different value is selected.
   */
  onChange?: (event: CallbackEvent<'s-date-spinner'>) => void;
  /**
   * Called when the date spinner is revealed or opened.
   */
  onFocus?: (event: CallbackEvent<'s-date-spinner'>) => void;
  /**
   * Called when the user makes a selection in the spinner.
   */
  onInput?: (event: CallbackEvent<'s-date-spinner'>) => void;
  /**
   * Current selected value for the spinner.
   *
   * This uses a date in `YYYY-MM-DD` format.
   * @default ''
   */
  value?: string;
}

export type DateTimeFormatHourCycle = 'h11' | 'h12' | 'h23' | 'h24';

export type DateTimeFormatMatcher = 'best fit' | 'basic';

export type DateTimeFormatMonth = 'short' | 'long' | 'narrow' | 'numeric' | '2-digit';

export type DateTimeFormatNumeric = 'numeric' | '2-digit';

export type DateTimeFormatStyle = 'short' | 'long' | 'full' | 'medium';

export type DateTimeFormatTimeZoneName = 'short' | 'long' | 'shortOffset' | 'longOffset' | 'shortGeneric' | 'longGeneric';

/**
 * Represents a discount applied to a cart or transaction, including amount and description.
 */
export interface Discount {
  /**
   * The discount value to apply. For `'Percentage'` type, this represents the percentage value (For example, "10" for 10% off). For `'FixedAmount'` type, this represents the fixed monetary amount to deduct from the line item price. Commonly used for discount calculations and displaying the discount value to merchants.
   */
  amount: number;
  /**
   * A human-readable description of the discount shown to merchants and customers. This typically includes the discount name, promotion details, or discount code (for example, "SUMMER2024", "10% off entire order", "Buy 2 Get 1 Free"). Returns `undefined` when no description is provided.
   */
  discountDescription?: string;
  /**
   * The [discount type](https://help.shopify.com/en/manual/discounts/discount-types) applied to this line item. Can be either `'Percentage'` for percentage-based discounts or `'FixedAmount'` for fixed monetary amount discounts. This determines how the discount amount is calculated and displayed.
   */
  type?: string;
  /**
   * The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code associated with the location currently active on POS.
   */
  currency?: string;
}

/**
 * Represents the allocation of a discount to a specific line item.
 */
export interface DiscountAllocation {
  /**
   * The amount of discount allocated.
   */
  allocatedAmount: MoneyV2;
}

export interface DividerProps {
  /**
   * Specify the direction of the divider. This uses [logical properties](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_logical_properties_and_values).
   * @default 'inline'
   */
  direction?: LayoutDirection;
  /**
   * A unique identifier for the element.
   */
  id?: string;
}

export interface EmailFieldProps {
  /**
   * Additional text to provide context or guidance for the field.
   * This text is displayed along with the field and its label
   * to offer more information or instructions to the user.
   *
   * This will also be exposed to screen reader users.
   */
  details?: string;
  /**
   * Disables the field, disallowing any interaction.
   * @default false
   */
  disabled?: boolean;
  /**
   * Indicate an error to the user. The field will be given a specific stylistic treatment
   * to communicate problems that have to be resolved immediately.
   */
  error?: string;
  /**
   * A unique identifier for the element.
   */
  id?: string;
  /**
   * Content to use as the field label.
   */
  label?: string;
  /**
   * Specifies the maximum number of characters allowed.
   */
  maxLength?: number;
  /**
   * Callback when the element loses focus.
   */
  onBlur?: (event: CallbackEvent<'s-email-field'>) => void;
  /**
   * Callback after editing completes (typically on blur).
   */
  onChange?: (event: CallbackEvent<'s-email-field'>) => void;
  /**
   * Callback when the element receives focus.
   */
  onFocus?: (event: CallbackEvent<'s-email-field'>) => void;
  /**
   * Callback when the user makes any changes in the field.
   */
  onInput?: (event: CallbackEvent<'s-email-field'>) => void;
  /**
   * A short hint that describes the expected value of the field.
   */
  placeholder?: string;
  /**
   * Whether the field needs a value. This requirement adds semantic value
   * to the field, but it will not cause an error to appear automatically.
   * If you want to present an error when this field is empty, you can do
   * so with the `error` property.
   * @default false
   */
  required?: boolean;
  /**
   * The current value for the field. If omitted, the field will be empty.
   */
  value?: string;
}

export interface EmbedProps {
  /**
   * A label that describes the purpose or contents of the embed. It will be read to users
   * using assistive technologies such as screen readers.
   *
   * @implementation for web-based implementations, this should map to the [title](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/title) attribute
   */
  accessibilityLabel?: string;
  /**
   * Adjust the block size.
   * @default 'auto'
   */
  blockSize?: SizeUnitsOrAuto;
  /**
   * Adjust the inline size.
   * @default 'auto'
   */
  inlineSize?: SizeUnitsOrAuto;
  /**
   * Adjust the maximum block size.
   * @default 'none'
   */
  maxBlockSize?: SizeUnitsOrNone;
  /**
   * Adjust the maximum inline size.
   * @default 'none'
   */
  maxInlineSize?: SizeUnitsOrNone;
  /**
   * Adjust the minimum block size.
   * @default '0'
   */
  minBlockSize?: SizeUnits;
  /**
   * Adjust the minimum inline size.
   * @default '0'
   */
  minInlineSize?: SizeUnits;
  /**
   * The source of the file to preview.
   *
   * The value must be either:
   * - A relative path that will be appended to your app's `application_url`.
   * - A full URL to your app's backend that will be used to return the file.
   *
   * Supported file types:
   * - HTML files
   * - Text files
   * - PDF files
   *
   * @implementation If this value is omitted, the component should render an empty state or nothing.
   */
  src?: string;
  /**
   * The content type of the file to display.
   * @default 'text/html'
   */
  type?: EmbedType;
}

/**
 * The content types supported by the Embed component.
 */
export type EmbedType = 'text/html' | 'text/plain' | 'application/pdf';

export interface EmptyStateProps {
  /**
   * The graphic to display in the empty state. The only supported components is icon, with a type of `alert-circle`, `search`, `info`, or `circle-info`.
   */
  graphic?: Slot;
  /**
   * The heading of the empty state.
   * @default ''
   */
  heading?: string;
  /**
   * The primary action to perform, provided as a button or link type element.
   */
  primaryAction?: Slot;
  /**
   * The secondary actions to perform, provided as button or link type elements.
   */
  secondaryActions?: Slot;
  /**
   * The subheading of the empty state.
   */
  subheading?: string;
}

/**
 * A completed exchange.
 */
export interface ExchangeCompleteEvent {
  /**
   * The remaining balance still owed on this transaction as a `Money` object. Typically zero for fully paid transactions. A positive balance indicates partial payment or layaway scenarios. A negative balance indicates overpayment, where change should be returned to the customer. Calculated as: `grandTotal` plus any `cashRoundingAdjustment`, minus the sum of all payment amounts. In a split payment where an earlier cash payment already gave change, a balance that is still unpaid is reported as a positive amount without subtracting that change.
   */
  balanceDue: Money;
  /**
   * The customer information if this transaction is associated with a customer account. Contains the customer ID for linking to customer records. Returns `undefined` for guest transactions where no customer was selected or when the transaction doesn't support customer association.
   */
  customer?: Customer;
  /**
   * An array of all discounts applied to this transaction, including cart-level discounts, automatic discounts, and discount codes. Each discount entry contains the discount amount, type, and description. Empty when no discounts were applied. The sum of discount amounts reduces the final transaction total.
   */
  discounts: Discount[];
  /**
   * The exchange ID linking the return and sale sides of the exchange.
   */
  exchangeId: number;
  /**
   * The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp when the transaction was executed and completed (for example, `"2024-05-15T14:30:00Z"`). This marks the exact moment the transaction was finalized, payment was processed, and the order was created. Commonly used for transaction history, chronological sorting, reporting, audit trails, and synchronization with external systems.
   */
  executedAt: string;
  /**
   * The final total amount the customer pays for this transaction as a `Money` object. This includes all line items, shipping charges, taxes, and accounts for all discounts. This is the amount that must be tendered through payment methods. Calculated as: subtotal + taxTotal + shipping - discounts.
   */
  grandTotal: Money;
  /**
   * An array of line items added to the customer in the exchange.
   */
  lineItemsAdded: LineItem[];
  /**
   * An array of line items removed from the customer in the exchange.
   */
  lineItemsRemoved: LineItem[];
  /**
   * The unique numeric identifier for the Shopify order created by this transaction. This ID links the POS transaction to the order record in Shopify's system and can be used for order lookups, tracking, and API operations. Returns `undefined` when order creation is pending.
   */
  orderId?: number;
  /**
   * An array of all payment methods used to complete this transaction. Each payment entry specifies the payment type (for example, cash, credit card), amount, and currency. For cash payments on sales, the amount is the cash the customer handed over, so it can exceed the amount owed. Multiple entries indicate split payments where the customer paid using multiple methods (for example, part cash, part credit card). The sum of all payment amounts should equal or exceed the `grandTotal` plus any `cashRoundingAdjustment`.
   */
  paymentMethods: Payment[];
  /**
   * The return-side ID. `undefined` when the exchange has no return side.
   */
  returnId?: number;
  /**
   * An array of shipping charges applied to this transaction. Each shipping line represents a shipping method with its price and associated taxes. Multiple entries can exist when different shipping methods apply to different items or when combining shipping with pickup. Empty for transactions with no shipping charges (for example, in-store purchases, digital products).
   */
  shippingLines: ShippingLine[];
  /**
   * The subtotal amount before taxes and after discounts are applied, as a `Money` object. This represents the sum of all line item prices (quantity × unit price) minus any discounts, but before tax is added. This is the taxable base amount for most tax calculations.
   */
  subtotal: Money;
  /**
   * An array of individual tax lines showing the detailed tax breakdown by jurisdiction and tax type. Each tax line represents a specific tax (for example, state tax, federal tax, VAT, GST) with its rate and calculated amount. Multiple tax lines can apply to a single transaction based on location, product taxability, and tax rules. Empty for tax-exempt transactions or when detailed tax breakdown isn't available.
   */
  taxLines: TaxLine[];
  /**
   * The total tax amount charged on this transaction as a `Money` object. This is the sum of all tax lines and represents the combined tax from all applicable tax jurisdictions and rules. Tax calculations are based on the location, products, customer, and tax settings configured in Shopify.
   */
  taxTotal: Money;
  /**
   * The tip amount added to this transaction as a `Money` object. This represents the gratuity the customer chose to add on top of the grand total, typically for service-based businesses or hospitality transactions. Tipping can be enabled through POS settings and may be added as a percentage or fixed amount. Returns `undefined` when no tip was added or when tipping is not enabled for the transaction.
   */
  tipAmount?: Money;
  /**
   * The transaction type identifier indicating which kind of transaction was completed (for example, `'Sale'` for new purchases, `'Return'` for refunds, `'Exchange'` for item swaps). Narrow on this field to access transaction-type-specific properties.
   */
  transactionType: ExchangeCompleteKind;
  /**
   * The cash rounding adjustment applied to this transaction as a `Money` object. Positive when the cash total was rounded up and negative when it was rounded down. Returns `undefined` when no cash rounding adjustment was applied.
   */
  cashRoundingAdjustment?: Money;
  /**
   * The source identifier POS assigned to this transaction. Matches the `sourceIdentifier` of the order this transaction belongs to. Returns `undefined` when POS didn't assign one.
   */
  sourceIdentifier?: string;
  /**
   * Whether the prices in this transaction include taxes (tax-inclusive pricing), rather than taxes being added on top. Matches the `taxesIncluded` field on the `Order` object in the GraphQL Admin API. Returns `undefined` when this information isn't available.
   */
  taxesIncluded?: boolean;
}

/**
 * The `transactionType` of a completed exchange.
 */
export type ExchangeCompleteKind = 'Exchange';

/**
 * A capability that the merchant and Shopify can grant a POS UI extension.
 *
 * - `block_checkout`: The merchant allowed this extension to block the
 *   checkout flow, for cart and payment validations. Whether an event can
 *   block still depends on its own `blocking` declaration.
 */
export type ExtensionCapability = 'block_checkout';

/**
 * Spacing between children: one value for both axes, or a block then an inline value.
 */
export type GapShorthand = SpacingKeyword | `${SpacingKeyword} ${SpacingKeyword}`;

export interface HeadingProps {
  /**
   * A unique identifier for the element.
   */
  id?: string;
}

/**
 * The options of `formatDate`: the standard `Intl.DateTimeFormatOptions` fields, and `inExtensionLocale`.
 */
export type I18nDateTimeFormatOptions = Intl.DateTimeFormatOptions & {inExtensionLocale?: boolean};

/**
 * A number to format: a `number` or a `bigint`.
 */
export type I18nNumber = number | bigint;

/**
 * The options of `formatNumber` and `formatCurrency`: the standard `Intl.NumberFormatOptions` fields, and `inExtensionLocale`.
 */
export type I18nNumberFormatOptions = Intl.NumberFormatOptions & {inExtensionLocale?: boolean};

/**
 * Translated text, or a sequence containing text and non-primitive replacement values.
 */
export type I18nTranslationResult = string | unknown[];

export interface IconProps {
  /**
   * Modify the color to be more or less intense.
   * @default 'base'
   */
  color?: ColorKeyword;
  /**
   * A unique identifier for the element.
   */
  id?: string;
  /**
   * Adjusts the size of the icon.
   * @default 'base'
   */
  size?: SizeKeyword;
  /**
   * Sets the tone of the icon, based on the intention of the information being conveyed.
   * @default 'auto'
   */
  tone?: ToneKeyword;
  /**
   * The type of icon to display.
   */
  type?: SupportedIconNames;
}

/**
 * The inline size options supported by the Image component.
 */
export type ImageInlineSize = 'fill' | 'auto';

/**
 * The image fitting options supported by the Image component.
 */
export type ImageObjectFit = 'contain' | 'cover';

export interface ImageProps {
  /**
   * Alternative text that describes the image content for users who can't see the image. This text is announced by screen readers, displayed when images fail to load or are blocked, and used by search engines for image indexing. Write concise, descriptive alt text that conveys the image's purpose and content (for example, "Product photo of blue running shoes" not "image" or "photo"). For decorative images that don't convey information, use an empty string (`alt=""`) to hide them from screen readers. For images containing text, include that text in the alt description. For complex images like charts or diagrams, consider providing a longer description elsewhere and summarizing in alt text. Alt text is required for accessibility compliance and should describe what users would miss if they couldn't see the image. Learn more about [`alt` on MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/img#alt).
   */
  alt?: string;
  /**
   * A unique identifier for the element.
   */
  id?: string;
  /**
   * Controls the displayed width of the image. Choose based on your layout requirements. For mobile interfaces, consider using `'fill'` with defined container dimensions to ensure consistent image display, as dynamic container heights can cause layout inconsistencies in scrollable views.
   *
   * - `'auto'` - Displays the image at its natural size. The image will not render until it has loaded, and the aspect ratio will be ignored. Use for images where maintaining original dimensions is important.
   * - `'fill'` - Makes the image take up 100% of the available inline size. The aspect ratio will be respected and the image will take the necessary space. Use for responsive layouts and flexible image containers.
   * @default 'auto'
   */
  inlineSize?: ImageInlineSize;
  /**
   * Determines how the content of the image is resized to fit its container.
   * The image is positioned in the center of the container.
   *
   * @see https://developer.mozilla.org/en-US/docs/Web/CSS/object-fit
   * @default 'contain'
   */
  objectFit?: ImageObjectFit;
  /**
   * The image source URL (remote URL or local file resource). When loading or no src is provided, a placeholder is rendered. Ensure URLs are properly formatted and properly formatted.
   */
  src?: string;
  /**
   * Border radius for the image corners.
   *
   * [1-to-4-value syntax](https://developer.mozilla.org/en-US/docs/Web/CSS/Shorthand_properties#edges_of_a_box) is
   * supported. Note that, contrary to CSS, it uses flow-relative values and the order is:
   *
   * - 4 values: `start-start start-end end-end end-start`
   * - 3 values: `start-start (start-end & end-start) end-end`
   * - 2 values: `(start-start & end-end) (start-end & end-start)`
   *
   * For example:
   * - `base` means all corners have `base` radius
   * - `base none` means start-start and end-end corners are `base`, start-end and end-start corners are `none`
   * - `base none large` means start-start is `base`, start-end and end-start are `none`, end-end is `large`
   * - `base none large small` means start-start is `base`, start-end is `none`, end-end is `large`, end-start is `small`
   * @default 'none'
   */
  borderRadius?: BorderRadiusShorthand;
}

/**
 * The result an interceptor returns. An empty `operations` list adds no
 * findings from this interceptor and doesn't remove or override findings from
 * other interceptors.
 */
export interface InterceptResult {
  /**
   * The operations to apply. Each operation can add one validation finding.
   */
  operations: Operation[];
}

/**
 * Identifies the payment method being attempted.
 *
 * `type` alone identifies singleton methods (for example `cash`). `identifier`
 * disambiguates method types a shop can have several of (for example custom
 * payment methods) as they become interceptable.
 */
export interface InterceptedPaymentMethod {
  /**
   * Present when `type` alone is ambiguous. Matching is exact on the pair.
   */
  identifier?: string;
  /**
   * The kind of payment method being attempted.
   */
  type: InterceptedPaymentMethodType;
}

/**
 * The kind of payment method being attempted.
 */
export type InterceptedPaymentMethodType = 'cash';

export type IntlLocaleMatcher = 'lookup' | 'best fit';

export type IntlTextWidth = 'short' | 'long' | 'narrow';

/**
 * Options for distributing and aligning content along the main axis.
 */
export type JustifyContentKeyword = 'normal' | 'space-between' | 'space-around' | 'space-evenly' | 'stretch' | 'unsafe center' | 'unsafe start' | 'unsafe end' | 'safe center' | 'safe start' | 'safe end' | 'center' | 'start' | 'end';

/**
 * Logical layout directions used by the Divider and Stack components.
 */
export type LayoutDirection = 'block' | 'inline';

/**
 * Represents an individual item in the shopping cart. Contains product information, pricing, quantity, discounts, and customization details for a single cart entry.
 */
export interface LineItem {
  /**
   * An array of discounts applied to this line item. Empty array if no discounts are active. Use for displaying line item savings and discount details.
   */
  discounts: Discount[];
  /**
   * Determines whether this line item is a gift card. Gift cards have special handling requirements and business logic. Use for implementing gift card-specific workflows.
   */
  isGiftCard: boolean;
  /**
   * The unit price of the line item. Returns 'undefined' for custom sales without set prices. Use for pricing calculations and displays.
   */
  price?: number;
  /**
   * The product 'ID' this line item represents. Returns 'undefined' for custom sales or non-product items. Use for product-specific operations and linking to product details.
   */
  productId?: number;
  /**
   * The custom key-value properties attached to this line item. Empty object if no properties are set. Use for metadata, customization options, or integration data.
   */
  properties: Record<string, string>;
  /**
   * The quantity of this item in the cart. Always a positive integer. Use for quantity displays, calculations, and inventory management.
   */
  quantity: number;
  /**
   * The Stock Keeping Unit (SKU) identifier for this line item. Returns 'undefined' if no SKU is configured. Use for inventory tracking and product identification.
   */
  sku?: string;
  /**
   * Determines whether this line item is subject to tax calculations. Use for tax computation, compliance, and pricing displays.
   */
  taxable: boolean;
  /**
   * The display title of the line item. Returns 'undefined' for items without titles. Use for customer-facing displays and cart item identification.
   */
  title?: string;
  /**
   * The unique identifier for this line item within the cart. Use for line item-specific operations like updates, removals, or property modifications.
   */
  uuid: string;
  /**
   * The product variant 'ID' this line item represents. Returns 'undefined' for custom sales or non-variant items. Use for variant-specific operations and product details.
   */
  variantId?: number;
  /**
   * The vendor or brand name for this line item. Returns 'undefined' if no vendor is set. Use for vendor-specific displays and organization.
   */
  vendor?: string;
  /**
   * The staff member 'ID' attributed to this line item. Returns 'undefined' if no staff attribution is set. Use for commission tracking and performance analytics.
   */
  attributedUserId?: number;
  /**
   * An array of tax lines applied to this line item, containing tax amounts and rates. Use for detailed tax reporting and compliance.
   */
  taxLines: TaxLine[];
  /**
   * Bundle components for this line item. Only present for [product bundles](/docs/apps/build/product-merchandising/bundles). Each component represents an individual item within the bundle with its own tax information.
   */
  components?: LineItemComponent[];
  /**
   * An array of discount allocations applied to this line item, providing detailed breakdown of how discounts are distributed. Returns 'undefined' if no allocations exist. Use for enhanced discount tracking and reporting.
   */
  discountAllocations?: DiscountAllocation[];
  /**
   * Determines whether this line item has selling plan groups (subscription options) available. Returns 'undefined' if selling plan information is unavailable. Use for displaying subscription options.
   */
  hasSellingPlanGroups?: boolean;
  /**
   * Determines whether this line item requires a selling plan (subscription) to be purchased. Returns 'undefined' if selling plan information is unavailable. Use for implementing subscription-based product handling.
   */
  requiresSellingPlan?: boolean;
  /**
   * The currently selected selling plan for this line item. Returns 'undefined' if no selling plan is applied. Contains selling plan details including 'ID', name, and delivery intervals. Use for subscription management and recurring purchase functionality.
   */
  sellingPlan?: SellingPlan;
}

/**
 * Represents a component of a [product bundle](/docs/apps/build/product-merchandising/bundles) line item. Bundle components contain the individual items that make up a bundle, each with their own pricing and tax information.
 */
export interface LineItemComponent {
  /**
   * The price for the custom sale item as currency string. Must be a valid positive amount. Use for non-catalog items and custom pricing.
   */
  price?: number;
  /**
   * The unique numeric identifier for the product this component represents, if applicable.
   */
  productId?: number;
  /**
   * The quantity of the custom sale item. Must be a positive integer. Use for quantity-based pricing and inventory management.
   */
  quantity: number;
  /**
   * An array of tax lines applied to this component.
   */
  taxLines: TaxLine[];
  /**
   * Determines whether the custom sale item is taxable. Set to `true` to apply tax calculations, `false` to exempt from taxes.
   */
  taxable: boolean;
  /**
   * The display name for the custom sale item. Appears on receipts and in cart displays. Should be descriptive and customer-friendly.
   */
  title?: string;
  /**
   * The unique numeric identifier for the product variant this component represents, if applicable.
   */
  variantId?: number;
  /**
   * An array of discount allocations applied to this component, providing a detailed breakdown of how discounts are distributed across bundle components. Returns `undefined` if no allocations exist.
   */
  discountAllocations?: DiscountAllocation[];
}

/**
 * Represents a discount applied to an individual line item in the cart.
 */
export interface LineItemDiscount {
  /**
   * The percentage or fixed amount for the discount.
   */
  amount: string;
  /**
   * The display name for the custom sale item. Appears on receipts and in cart displays. Should be descriptive and customer-friendly.
   */
  title: string;
  /**
   * The discount type.
   */
  type: LineItemDiscountType;
}

/**
 * Defines the type of discount applied to individual line items. Specifies whether the discount is percentage-based or a fixed amount reduction.
 */
export type LineItemDiscountType = 'Percentage' | 'FixedAmount';

/**
 * Represents a refund applied to a line item, including when it was created and the quantity refunded.
 */
export interface LineItemRefund {
  /**
   * The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp when the refund was created and processed (for example, `"2024-05-15T14:30:00Z"`). This indicates when the refund was initiated and can be used for chronological sorting, refund history displays, or audit trails.
   */
  createdAt: string;
  /**
   * The number of units refunded in this refund transaction. This must be a positive integer representing how many items were returned to inventory or credited back to the customer. Multiple refunds can exist for the same line item if partial refunds were processed over time.
   */
  quantity: number;
}

/**
 * The action commands supported by the Link component.
 */
export type LinkCommand = '--auto' | '--show' | '--hide' | '--toggle' | '--copy';

export interface LinkProps {
  /**
   * A label that describes the purpose or contents of the link. It will be read to users using assistive technologies such as screen readers.
   *
   * Use this when using only an icon or the content of the link is not enough context
   * for users using assistive technologies.
   */
  accessibilityLabel?: string;
  /**
   * Sets the action the `commandFor` target should take when this component is activated. Available options:
   *
   * - `'--auto'`: Performs the default action appropriate for the target component.
   * - `'--show'`: Displays the target component if it's currently hidden.
   * - `'--hide'`: Conceals the target component from view.
   * - `'--toggle'`: Alternates the target component between visible and hidden states.
   * - `'--copy'`: Copies the target clipboard item.
   *
   * The supported actions vary by target component type. Learn more about the [`command` attribute](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/button#command).
   */
  command?: LinkCommand;
  /**
   * The ID of the component to control when this component is activated. Pair with the `command` property to specify what action to perform on the target component. Learn more about the [`commandFor` attribute](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/button#commandfor).
   */
  commandFor?: string;
  /**
   * A unique identifier for the element.
   */
  id?: string;
  /**
   * Called when the link is activated.
   */
  onClick?: (event: CallbackEvent<'s-link'>) => void;
}

/**
 * The input for `applyMetafieldChange()`. Use the `type` property to specify the operation.
 *
 * - `MetafieldUpdateCartChange` (`type: 'updateCartMetafield'`): Creates or updates a cart [metafield](/docs/apps/build/custom-data/metafields). POS returns an error for it.
 * - `MetafieldRemoveCartChange` (`type: 'removeCartMetafield'`): Removes a cart metafield. POS returns an error for it.
 * - `MetafieldUpdateCartLineChange` (`type: 'updateCartLineMetafield'`): Creates or updates a metafield on a line item.
 * - `MetafieldRemoveCartLineChange` (`type: 'removeCartLineMetafield'`): Removes a metafield from a line item.
 */
export type MetafieldChange = MetafieldUpdateCartChange | MetafieldRemoveCartChange | MetafieldUpdateCartLineChange | MetafieldRemoveCartLineChange;

/**
 * The result of one change passed to `applyMetafieldChange()`. Use the `type` property to determine whether the change succeeded or failed.
 */
export type MetafieldChangeResult = MetafieldChangeResultSuccess | MetafieldChangeResultError;

/**
 * The result of a failed metafield change. Check the `message` property for details about what went wrong.
 */
export interface MetafieldChangeResultError {
  /**
   * A message that explains the error. This message is useful for debugging. It isn't localized and shouldn't be displayed to staff.
   *
   * Render your own localized error text rather than displaying this message to staff.
   */
  message: string;
  /**
   * Indicates that the metafield change couldn't be applied. Check the `message` property for details.
   */
  type: MetafieldChangeResultErrorKind;
}

/**
 * The `type` of a `MetafieldChangeResultError`.
 */
export type MetafieldChangeResultErrorKind = 'error';

/**
 * The result of a successful metafield change. The `type` property is `'success'`.
 */
export interface MetafieldChangeResultSuccess {
  /**
   * Indicates that the metafield change was applied successfully.
   */
  type: MetafieldChangeResultSuccessKind;
}

/**
 * The `type` of a `MetafieldChangeResultSuccess`.
 */
export type MetafieldChangeResultSuccessKind = 'success';

/**
 * A [metafield](/docs/apps/build/custom-data/metafields) to create or update, such as with `applyMetafieldChange()`. Named after the Admin GraphQL API's [`MetafieldInput`](/docs/api/admin-graphql/latest/input-objects/MetafieldInput), with `key`, `value`, and `type` required.
 */
export interface MetafieldInput {
  /**
   * The name of the metafield. POS shows a line item metafield in the cart as `key: value`, unless the key starts with `_` or the value is empty. See `shopify.applyMetafieldChange()`.
   */
  key: string;
  /**
   * The namespace of the metafield. When omitted, the metafield is stored in the app-reserved namespace (`$app`) of the app that owns the extension. An extension can also write shared namespaces, such as `custom`. It can't write the reserved namespace of another app.
   */
  namespace?: string;
  /**
   * The metafield's information type. When an `ORDER_LINE_ITEM` metafield definition has the same namespace and key, this must be the type of the definition. POS checks values on the device when it can, and Shopify checks every value when it creates the order. See `shopify.applyMetafieldChange()`. See the [metafield types documentation](/docs/apps/build/custom-data/metafields/list-of-data-types) for a list of supported types.
   */
  type: string;
  /**
   * The information to store in the metafield, at most 65,536 characters.
   */
  value: string;
}

/**
 * Removes a cart [metafield](/docs/apps/build/custom-data/metafields). Pass this to `applyMetafieldChange()` to delete a metafield by key and namespace.
 *
 * POS returns an error for this change in every cart. To remove a value from a line item, use `MetafieldRemoveCartLineChange`.
 */
export interface MetafieldRemoveCartChange {
  /**
   * The name of the metafield to remove.
   */
  key: string;
  /**
   * The namespace of the metafield to remove. When omitted, the app-reserved namespace (`$app`) of the app that owns the extension is used.
   */
  namespace?: string;
  /**
   * Identifies this as a cart metafield removal. Set this when creating a change to delete an existing metafield by key and namespace.
   */
  type: MetafieldRemoveCartChangeKind;
}

/**
 * The `type` of a `MetafieldRemoveCartChange`.
 */
export type MetafieldRemoveCartChangeKind = 'removeCartMetafield';

/**
 * Removes a [metafield](/docs/apps/build/custom-data/metafields) from one cart line item. Pass this to `applyMetafieldChange()` to delete a line item metafield by key and namespace.
 *
 * Available on line items being sold, including the new items of an exchange. Not available on line items being returned.
 */
export interface MetafieldRemoveCartLineChange {
  /**
   * The name of the metafield to remove.
   */
  key: string;
  /**
   * The `uuid` of the line item to change.
   */
  lineItemUuid: string;
  /**
   * The namespace of the metafield to remove. When omitted, the app-reserved namespace (`$app`) of the app that owns the extension is used.
   */
  namespace?: string;
  /**
   * Identifies this as a line item metafield removal. Set this when creating a change to delete an existing metafield from a line item.
   */
  type: MetafieldRemoveCartLineChangeKind;
}

/**
 * The `type` of a `MetafieldRemoveCartLineChange`.
 */
export type MetafieldRemoveCartLineChangeKind = 'removeCartLineMetafield';

/**
 * Creates or updates a cart [metafield](/docs/apps/build/custom-data/metafields). Pass this to `applyMetafieldChange()` to set a metafield value. If a metafield with the provided key and namespace doesn't already exist, then it gets created.
 *
 * POS returns an error for this change in every cart. To set a value on a line item, use `MetafieldUpdateCartLineChange`.
 */
export interface MetafieldUpdateCartChange {
  /**
   * The metafield data to set on the cart. If a metafield with this key and namespace already exists, then its value is replaced.
   */
  metafield: MetafieldInput;
  /**
   * Identifies this as a cart metafield creation or update. Set this when creating a change to set a metafield value.
   */
  type: MetafieldUpdateCartChangeKind;
}

/**
 * The `type` of a `MetafieldUpdateCartChange`.
 */
export type MetafieldUpdateCartChangeKind = 'updateCartMetafield';

/**
 * Creates or updates a [metafield](/docs/apps/build/custom-data/metafields) on one cart line item. Pass this to `applyMetafieldChange()` to set a line item metafield value. If a metafield with the provided key and namespace doesn't already exist on the line item, then it gets created. A line item can have at most 25 metafields.
 *
 * Available on line items being sold, including the new items of an exchange. Not available on line items being returned.
 */
export interface MetafieldUpdateCartLineChange {
  /**
   * The `uuid` of the line item to change.
   */
  lineItemUuid: string;
  /**
   * The metafield data to set on the line item. If a metafield with this key and namespace already exists on the line item, then its value is replaced.
   */
  metafield: MetafieldInput;
  /**
   * Identifies this as a line item metafield creation or update. Set this when creating a change to set a metafield value on a line item.
   */
  type: MetafieldUpdateCartLineChangeKind;
}

/**
 * The `type` of a `MetafieldUpdateCartLineChange`.
 */
export type MetafieldUpdateCartLineChangeKind = 'updateCartLineMetafield';

export interface ModalProps {
  /**
   * A title that describes the content of the modal.
   */
  heading?: string;
  /**
   * A unique identifier for the element.
   */
  id?: string;
  /**
   * The callback when the modal is hidden. Use this event to perform cleanup tasks, update application state, or trigger other actions when the modal is dismissed or closed.
   */
  onHide?: (event: CallbackEvent<'s-modal'>) => void;
  /**
   * The callback when the modal is shown. Use this event to initialize modal content, focus specific elements, or perform setup tasks when the modal becomes visible.
   */
  onShow?: (event: CallbackEvent<'s-modal'>) => void;
  /**
   * The primary action button displayed in the modal. The tone of the button is used to define the tone of the modal. If omitted, the modal will default to an `'info'` tone, and show an OK button, translated according to the user's locale.
   */
  primaryAction?: Slot;
  /**
   * The secondary action buttons displayed in the modal. Use this slot to provide alternative actions or cancel options that give users flexibility in how they respond to the modal.
   */
  secondaryActions?: Slot;
}

/**
 * Represents a monetary amount with currency information.
 */
export interface Money {
  /**
   * The monetary amount as a number.
   */
  amount: number;
  /**
   * The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code associated with the location currently active on POS.
   */
  currency: string;
}

/**
 * Represents a monetary amount as a string with explicit currency code.
 */
export interface MoneyV2 {
  /**
   * The monetary amount as a string.
   */
  amount: string;
  /**
   * The ISO currency code (for example, USD, CAD).
   */
  currencyCode: string;
}

/**
 * The event object for the `currententrychange` event, which fires when `Navigation.currentEntry` has changed due to navigation within the extension modal. Use to access information about the previous navigation entry when responding to navigation changes.
 */
export interface NavigationCurrentEntryChangeEvent {
  /**
   * The `NavigationHistoryEntry` that was navigated away from. Use to access the previous URL, key, or state when tracking navigation transitions or implementing breadcrumb-style navigation.
   */
  from: NavigationHistoryEntry;
}

/**
 * The navigation events, each with the event object its listeners receive.
 */
export interface NavigationEventMap {
  /**
   * Fires when the active history entry changes, such as when the user navigates to a different screen within the extension modal. This can happen before the screen finishes appearing. Listeners receive the previous history entry in `event.from`.
   */
  currententrychange: NavigationCurrentEntryChangeEvent;
  /**
   * Fires after the extension screen becomes active and finishes its native transition. The callback receives a standard `Event`, not a history entry. When navigating back, register the listener on the screen that will reappear: the departing screen is removed and cannot receive the completion event. Older POS builds without support for this event do not emit it.
   */
  navigatesuccess: NavigationSuccessEvent;
}

/**
 * Represents a single entry in the navigation history stack. Contains the URL and unique identifier for tracking navigation state and implementing history-based navigation.
 */
export interface NavigationHistoryEntry {
  /**
   * Returns a clone of the available state associated with this history entry. Use to retrieve navigation state data that was passed during navigation or to implement state-based navigation logic.
   */
  getState: () => unknown;
  /**
   * A unique, UA-generated value that represents the history entry's slot in the entries list rather than the entry itself. Use for tracking navigation history or implementing navigation-based logic.
   */
  key: string;
  /**
   * The URL of this history entry. Use for URL-based navigation logic, deep-linking, or displaying current location information.
   */
  url: string;
}

/**
 * Specifies configuration options for navigation operations. Allows passing state data that persists across navigation transitions.
 */
export interface NavigationNavigateOptions {
  /**
   * Developer-defined information to be stored in the associated `NavigationHistoryEntry` once the navigation is complete, retrievable using `getState()`. Use to pass data between navigation states or implement stateful navigation workflows.
   */
  state?: unknown;
}

/**
 * The portable payload of a navigation completion event; the TypeScript generator uses the platform Event object.
 */
export type NavigationSuccessEvent = Event;

/**
 * Available controls for a number field.
 */
export type NumberFieldControls = 'auto' | 'stepper' | 'none';

/**
 * Virtual keyboard modes for numeric input.
 */
export type NumberFieldInputMode = 'decimal' | 'numeric';

export interface NumberFieldProps {
  /**
   * The additional content to be displayed in the field. Commonly used to display clickable text or action elements. Use the `slot="accessory"` attribute to place elements in this area. This slot isn't supported when using `stepper` controls.
   */
  accessory?: Slot;
  /**
   * The type of controls displayed for the field:
   *
   * - `'auto'` - An automatic setting where the presence of controls depends on the surface and context. The system determines the most appropriate control type based on the usage scenario.
   * - `'stepper'` - Displays increment (+) and decrement (-) buttons for adjusting the numeric value. When `stepper` controls are enabled, the field behavior is constrained: it accepts only integer values, always contains a value (never empty), and automatically validates against `min` and `max` bounds. The `label`, `details`, `placeholder`, `error`, `required`, and `inputMode` properties aren't supported with `stepper` controls.
   * - `'none'` - A control type with no visible controls where users must input the value manually using the keyboard.
   * @default 'auto'
   */
  controls?: NumberFieldControls;
  /**
   * The additional text to provide context or guidance for the field. This text is displayed along with the field and its label to offer more information or instructions to the user. This will also be exposed to screen reader users. This property isn't supported when using `stepper` controls.
   */
  details?: string;
  /**
   * Disables the field, disallowing any interaction.
   * @default false
   */
  disabled?: boolean;
  /**
   * An error message that indicates a problem to the user. The field receives specific stylistic treatment to communicate issues that must be resolved immediately. This property isn't supported when using `stepper` controls.
   */
  error?: string;
  /**
   * A unique identifier for the element.
   */
  id?: string;
  /**
   * The virtual keyboard layout that the field displays for numeric input. This property isn't supported when using `stepper` controls.
   *
   * - `'decimal'` - A keyboard layout that includes decimal point support for entering fractional numbers, prices, or measurements with decimal precision.
   * - `'numeric'` - A keyboard layout optimized for integer-only entry without decimal point support, ideal for quantities, counts, or whole number values.
   * @default 'decimal'
   */
  inputMode?: NumberFieldInputMode;
  /**
   * The text content that displays as the field label, describing the numeric information being requested. This property isn't supported when using `stepper` controls.
   */
  label?: string;
  /**
   * The highest decimal or integer to be accepted for the field.
   * When used with `step` the value will round down to the max number.
   *
   * Note: a user will still be able to use the keyboard to input a number higher than
   * the max. It is up to the developer to add appropriate validation.
   */
  max?: number;
  /**
   * The lowest decimal or integer to be accepted for the field.
   * When used with `step` the value will round up to the min number.
   *
   * Note: a user will still be able to use the keyboard to input a number lower than
   * the min. It is up to the developer to add appropriate validation.
   */
  min?: number;
  /**
   * A callback function that executes when the element loses focus.
   */
  onBlur?: (event: CallbackEvent<'s-number-field'>) => void;
  /**
   * A callback function that executes after editing completes, typically on blur.
   */
  onChange?: (event: CallbackEvent<'s-number-field'>) => void;
  /**
   * A callback function that executes when the element receives focus.
   */
  onFocus?: (event: CallbackEvent<'s-number-field'>) => void;
  /**
   * A callback function that executes when the user makes any changes in the field.
   */
  onInput?: (event: CallbackEvent<'s-number-field'>) => void;
  /**
   * A short hint that provides guidance about the expected value of the field. This property isn't supported when using `stepper` controls due to constrained space, especially on phones.
   */
  placeholder?: string;
  /**
   * Whether the field needs a value. This requirement adds semantic value to the field but doesn't cause an error to appear automatically. Use the `error` property to present validation errors. This property isn't supported when using `stepper` controls.
   * @default false
   */
  required?: boolean;
  /**
   * The current value for the field. If omitted, the field will be empty.
   */
  value?: string;
}

export type NumberFormatCompactDisplay = 'short' | 'long';

export type NumberFormatCurrencyDisplay = 'symbol' | 'code' | 'name' | 'narrowSymbol';

export type NumberFormatCurrencySign = 'standard' | 'accounting';

export type NumberFormatNotation = 'standard' | 'scientific' | 'engineering' | 'compact';

export type NumberFormatSignDisplay = 'auto' | 'never' | 'always' | 'exceptZero';

export type NumberFormatStyle = 'decimal' | 'percent' | 'currency' | 'unit';

/**
 * A single host operation produced by an interceptor.
 */
export interface Operation {
  validationAdd?: ValidationAdd;
}

/**
 * The ID and name of an order or draft order.
 */
export interface Order {
  /**
   * The unique identifier for the order or draft order.
   */
  id: number;
  /**
   * The name of the order or draft order as configured by the merchant.
   */
  name: string;
}

/**
 * Represents a line item from an order, extending the base line item with current quantity and refund information.
 */
export interface OrderLineItem {
  /**
   * The staff member 'ID' attributed to this line item. Returns 'undefined' if no staff attribution is set. Use for commission tracking and performance analytics.
   */
  attributedUserId?: number;
  /**
   * Bundle components for this line item. Only present for [product bundles](/docs/apps/build/product-merchandising/bundles). Each component represents an individual item within the bundle with its own tax information.
   */
  components?: LineItemComponent[];
  /**
   * The current quantity of items that remain with the customer after accounting for refunds. This is calculated as the original `quantity` minus any refunded quantities. For example, if 5 items were ordered and 2 were refunded, `currentQuantity` would be `3`. This value reflects the net quantity the customer kept from this line item.
   */
  currentQuantity: number;
  /**
   * An array of discount allocations applied to this line item, providing detailed breakdown of how discounts are distributed. Returns 'undefined' if no allocations exist. Use for enhanced discount tracking and reporting.
   */
  discountAllocations?: DiscountAllocation[];
  /**
   * An array of discounts applied to this line item. Empty array if no discounts are active. Use for displaying line item savings and discount details.
   */
  discounts: Discount[];
  /**
   * Determines whether this line item has selling plan groups (subscription options) available. Returns 'undefined' if selling plan information is unavailable. Use for displaying subscription options.
   */
  hasSellingPlanGroups?: boolean;
  /**
   * Determines whether this line item is a gift card. Gift cards have special handling requirements and business logic. Use for implementing gift card-specific workflows.
   */
  isGiftCard: boolean;
  /**
   * The unit price of the line item. Returns 'undefined' for custom sales without set prices. Use for pricing calculations and displays.
   */
  price?: number;
  /**
   * The product 'ID' this line item represents. Returns 'undefined' for custom sales or non-product items. Use for product-specific operations and linking to product details.
   */
  productId?: number;
  /**
   * The custom key-value properties attached to this line item. Empty object if no properties are set. Use for metadata, customization options, or integration data.
   */
  properties: Record<string, string>;
  /**
   * The quantity of this item in the cart. Always a positive integer. Use for quantity displays, calculations, and inventory management.
   */
  quantity: number;
  /**
   * An array of all refund transactions applied to this line item, ordered chronologically. Each refund entry tracks when the refund occurred and how many units were refunded. Multiple entries indicate partial refunds processed over time. Returns `undefined` or empty array when no refunds have been applied to this line item.
   */
  refunds?: LineItemRefund[];
  /**
   * Determines whether this line item requires a selling plan (subscription) to be purchased. Returns 'undefined' if selling plan information is unavailable. Use for implementing subscription-based product handling.
   */
  requiresSellingPlan?: boolean;
  /**
   * The currently selected selling plan for this line item. Returns 'undefined' if no selling plan is applied. Contains selling plan details including 'ID', name, and delivery intervals. Use for subscription management and recurring purchase functionality.
   */
  sellingPlan?: SellingPlan;
  /**
   * The Stock Keeping Unit (SKU) identifier for this line item. Returns 'undefined' if no SKU is configured. Use for inventory tracking and product identification.
   */
  sku?: string;
  /**
   * An array of tax lines applied to this line item, containing tax amounts and rates. Use for detailed tax reporting and compliance.
   */
  taxLines: TaxLine[];
  /**
   * Determines whether this line item is subject to tax calculations. Use for tax computation, compliance, and pricing displays.
   */
  taxable: boolean;
  /**
   * The display title of the line item. Returns 'undefined' for items without titles. Use for customer-facing displays and cart item identification.
   */
  title?: string;
  /**
   * The unique identifier for this line item within the cart. Use for line item-specific operations like updates, removals, or property modifications.
   */
  uuid: string;
  /**
   * The product variant 'ID' this line item represents. Returns 'undefined' for custom sales or non-variant items. Use for variant-specific operations and product details.
   */
  variantId?: number;
  /**
   * The vendor or brand name for this line item. Returns 'undefined' if no vendor is set. Use for vendor-specific displays and organization.
   */
  vendor?: string;
}

/**
 * An element node.
 */
export interface POSListElementNode {
  /**
   * Child nodes.
   */
  children?: POSListTemplateNode[];
  /**
   * The node variant.
   */
  kind: POSListElementNodeKind;
  /**
   * The element attributes, keyed by property name.
   */
  props?: Record<string, POSListTemplateProp>;
  /**
   * The element tag.
   */
  tag: string;
}

/**
 * The `kind` of an element node.
 */
export type POSListElementNodeKind = 'element';

/**
 * The row field at `path`, passed through with its original type (`bind:prop="path"`).
 */
export interface POSListFieldProp {
  /**
   * The property-value variant.
   */
  kind: POSListFieldPropKind;
  /**
   * The row-field path.
   */
  path: string;
}

/**
 * The `kind` of a row-field property.
 */
export type POSListFieldPropKind = 'field';

/**
 * `{{#if path}}…{{/if}}`: children render only when the field is truthy.
 */
export interface POSListIfNode {
  /**
   * Child nodes.
   */
  children: POSListTemplateNode[];
  /**
   * The node variant.
   */
  kind: POSListIfNodeKind;
  /**
   * The row-field path.
   */
  path: string;
}

/**
 * The `kind` of an `if` node.
 */
export type POSListIfNodeKind = 'if';

/**
 * One `<s-pos-list-item templateId="…">` root in a POSList template.
 */
export interface POSListItemTemplate {
  /**
   * The template nodes rendered inside this item template.
   */
  children: POSListTemplateNode[];
  /**
   * The identifier referenced by a row's `templateFor` field.
   */
  templateId: string;
  /**
   * Button rows fire `rowclick`; text rows render static content.
   */
  type: POSListItemType;
}

/**
 * The type of POSList item template, distinguishing interactive button rows from static text rows.
 */
export type POSListItemType = 'button' | 'text';

/**
 * A static value. Web component attributes yield strings, or `true` when valueless.
 */
export interface POSListLiteralProp {
  /**
   * The property-value variant.
   */
  kind: POSListLiteralPropKind;
  /**
   * The static property value.
   */
  value: POSListLiteralValue;
}

/**
 * The `kind` of a literal property.
 */
export type POSListLiteralPropKind = 'literal';

/**
 * A static property value: a string, or `true` for a valueless attribute.
 */
export type POSListLiteralValue = string | boolean;

/**
 * An object segment that looks up a row-field path in POSList template text.
 */
export interface POSListPathSegment {
  /**
   * The row-field path interpolated into the surrounding text.
   */
  path: string;
}

/**
 * Displays a virtualized list of rows rendered from plain data and item templates compiled with
 * `posListTemplate`.
 */
export interface POSListProps {
  /**
   * Content displayed before the rows as part of the list's scrollable content.
   */
  header?: Slot;
  /**
   * A unique identifier for the element.
   */
  id?: string;
  /**
   * Reusable templates that define the layout of list rows. Use `posListTemplate` to define one or
   * more `<s-pos-list-item>` templates.
   */
  itemTemplates?: POSListTemplates;
  /**
   * Whether more data is being loaded. Set to `true` when paginating and fetching additional data
   * for the list. POS shows a progress indicator after the last row.
   * @default false
   */
  loadingMore?: boolean;
  /**
   * Callback when the list has scrolled near its end and more rows should be loaded.
   */
  onLoadMore?: (event: CallbackEvent<'s-pos-list'>) => void;
  /**
   * Callback when a `button` row is activated. Rows rendered by a `text` template never fire it.
   */
  onRowClick?: (event: Omit<CallbackEvent<'s-pos-list'>, 'detail'> & {detail: POSListRowClickDetail}) => void;
  /**
   * An array of POSListRow objects that define the content of each row in the list.
   * @default []
   */
  rows?: POSListRow[];
}

/**
 * A row supplied to `s-pos-list`. In the new-major 2027-01 wire format, `id` and `templateFor` route the row, while `data` supplies template bindings. Paths in `{{path}}`, `bind:prop`, and `{{#if path}}` resolve inside `data` (for example `title`, not `data.title`). Missing data is an empty map. Earlier top-level arbitrary template fields are not supported in this format. Row-click `detail.item` preserves the full row, including nested data.
 */
export interface POSListRow {
  /**
   * A unique identifier for the row. It keys virtualization and identity across incremental loads.
   */
  id: string;
  /**
   * The `templateId` of the item template that renders this row.
   */
  templateFor: string;
  /**
   * Template values. Paths resolve inside this map, without a `data.` prefix. Omission provides an empty map.
   */
  data?: Record<string, unknown>;
}

/**
 * The `detail` of the event of an `s-pos-list` `button` row that the user activates.
 */
export interface POSListRowClickDetail {
  /**
   * The position of the row in `rows`.
   */
  index: number;
  /**
   * The activated row.
   */
  item: POSListRow;
}

/**
 * A string built from literal pieces and `{{path}}` lookups.
 */
export interface POSListSegmentsProp {
  /**
   * The property-value variant.
   */
  kind: POSListSegmentsPropKind;
  /**
   * Template segments. Segments may be literal strings or `POSListPathSegment` objects containing a row-field path.
   */
  segments: POSListTemplateSegment[];
}

/**
 * The `kind` of an interpolated property.
 */
export type POSListSegmentsPropKind = 'segments';

/**
 * A POSList template node. Its `kind` selects an element, text, or conditional node.
 */
export type POSListTemplateNode = POSListElementNode | POSListTextNode | POSListIfNode;

/**
 * A POSList template property value. Its `kind` selects a literal, row-field value, or interpolated text.
 */
export type POSListTemplateProp = POSListLiteralProp | POSListFieldProp | POSListSegmentsProp;

/**
 * A piece of POSList template text: a literal string, or a row-field lookup.
 */
export type POSListTemplateSegment = string | POSListPathSegment;

/**
 * Reusable item templates for the POSList component.
 */
export interface POSListTemplates {
  /**
   * The reusable templates that define the layout of POSList rows.
   */
  templates: POSListItemTemplate[];
}

/**
 * Literal text, possibly interpolated with `{{path}}` lookups.
 */
export interface POSListTextNode {
  /**
   * The node variant.
   */
  kind: POSListTextNodeKind;
  /**
   * Template segments. Segments may be literal strings or `POSListPathSegment` objects containing a row-field path.
   */
  segments: POSListTemplateSegment[];
}

/**
 * The `kind` of a text node.
 */
export type POSListTextNodeKind = 'text';

/**
 * Padding of one axis: one or two padding values, or `''` for no override.
 */
export type PaddingAxisShorthand = PaddingKeyword | `${PaddingKeyword} ${PaddingKeyword}` | '';

/**
 * Padding values use the semantic size scale and may also remove padding.
 */
export type PaddingKeyword = 'small-500' | 'small-400' | 'small-300' | 'small-200' | 'small-100' | 'small' | 'base' | 'large' | 'large-100' | 'large-200' | 'large-300' | 'large-400' | 'large-500' | 'none';

/**
 * Padding values and an empty string, which means there is no override.
 */
export type PaddingKeywordOrEmpty = 'small-500' | 'small-400' | 'small-300' | 'small-200' | 'small-100' | 'small' | 'base' | 'large' | 'large-100' | 'large-200' | 'large-300' | 'large-400' | 'large-500' | 'none' | '';

/**
 * Padding of every edge: one to four padding values, in [1-to-4-value syntax](https://developer.mozilla.org/en-US/docs/Web/CSS/Shorthand_properties#edges_of_a_box) order.
 */
export type PaddingShorthand = PaddingKeyword | `${PaddingKeyword} ${PaddingKeyword}` | `${PaddingKeyword} ${PaddingKeyword} ${PaddingKeyword}` | `${PaddingKeyword} ${PaddingKeyword} ${PaddingKeyword} ${PaddingKeyword}`;

export interface PageProps {
  /**
   * The content to display in the page's sidebar. This area is for content that is tangentially related to the main content, such as navigation or contextual information. Use the `slot="aside"` attribute to place content in this area.
   */
  aside?: Slot;
  /**
   * The main page heading displayed in the action bar at the top of the page.
   * @default ''
   */
  heading?: string;
  /**
   * A unique identifier for the element.
   */
  id?: string;
  /**
   * A button element to display in the action bar. Only a single button is supported. Use the `slot="secondary-actions"` attribute to place content in this area.
   */
  secondaryActions?: Slot;
  /**
   * A secondary page heading displayed under the main heading in the action bar.
   */
  subheading?: string;
}

/**
 * Specifies parameters for cursor-based pagination. Includes the cursor position and the number of results to retrieve per page.
 */
export interface PaginationParams {
  /**
   * Specifies the page cursor. Items after this cursor will be returned.
   */
  afterCursor?: string;
  /**
   * Specifies the number of results to be returned in this page. The maximum number of items that will be returned is 50.
   */
  first?: number;
}

/**
 * Represents a payment applied to a transaction, including the amount, currency, and payment method type.
 */
export interface Payment {
  /**
   * The payment amount. For cash payments on `Sale` transactions in POS 11.16.0 and later, this is the cash the customer handed over, including any change given back. For other payment methods, other transaction types, and cash in earlier POS versions, it's the amount recorded on the payment transaction.
   */
  amount: number;
  /**
   * The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code associated with the location currently active on POS.
   */
  currency: string;
  /**
   * The payment method type.
   */
  type: PaymentMethod;
}

/**
 * The available payment method types for POS transactions.
 */
export type PaymentMethod = 'Cash' | 'Custom' | 'CreditCard' | 'CardPresentRefund' | 'StripeCardPresentRefund' | 'GiftCard' | 'StripeCreditCard' | 'ShopPay' | 'StoreCredit' | 'Unknown';

/**
 * Targets the payment attempt being intercepted.
 */
export type PaymentTarget = '$.payment';

/**
 * A target that a `paymentvalidations` interceptor can use. The only
 * supported target is the payment attempt.
 */
export type PaymentValidationTarget = PaymentTarget;

/**
 * The event a `paymentvalidations` interceptor receives. Carries the tender
 * attempt's payment method and amount; split payments produce one event per
 * tender, each with its own amount.
 */
export interface PaymentValidationsEvent {
  /**
   * The cash amount received for this tender, in presentment currency.
   */
  amount: MoneyV2;
  /**
   * The payment method staff selected.
   */
  paymentMethod: InterceptedPaymentMethod;
  /**
   * The event name, always `'paymentvalidations'`.
   */
  type: PaymentValidationsEventKind;
}

/**
 * The data carried by a `paymentvalidations` event.
 */
export interface PaymentValidationsEventData {
  /**
   * The cash amount received for this tender, in presentment currency.
   */
  amount: MoneyV2;
  /**
   * The payment method staff selected.
   */
  paymentMethod: InterceptedPaymentMethod;
}

/**
 * The name of the `paymentvalidations` workflow.
 */
export type PaymentValidationsEventKind = 'paymentvalidations';

/**
 * The PIN is accepted.
 */
export interface PinAccepted {
  /**
   * Whether the PIN should be accepted or rejected.
   */
  result: PinAcceptedKind;
}

/**
 * The `result` of an accepted PIN.
 */
export type PinAcceptedKind = 'accept';

/**
 * The valid PIN length values (4-10 digits). Commonly used to configure minimum and maximum PIN length requirements.
 */
export type PinLength = 4 | 5 | 6 | 7 | 8 | 9 | 10;

/**
 * Defines a custom action button for the PIN pad interface with a label and click handler.
 */
export interface PinPadActionType {
  /**
   * The content for the prompt on the pin pad. Use to provide clear instructions or context about what the PIN is being used for.
   */
  label: string;
  /**
   * Called when the action button is clicked. Can return the PIN digits directly as an array of numbers, or return a Promise that resolves to the PIN array. Use for implementing custom PIN retrieval logic or validation workflows.
   */
  onClick: () => number[] | Promise<number[]>;
}

/**
 * Specifies configuration options for displaying the PIN pad interface. Includes callback functions for PIN entry events, dismissal handling, and customizable labels and messaging.
 */
export interface PinPadOptions {
  /**
   * Whether the pin should be automatically submitted when the user has entered the maximum PIN length. Use for PIN entry experiences where users don't need to manually submit after entering the required digits.
   * @default false
   */
  autoSubmit?: boolean;
  /**
   * The content for the prompt on the pin pad. Use to provide clear instructions or context about what the PIN is being used for.
   */
  label?: string;
  /**
   * Whether the entered PIN should be masked for security. When `true`, PIN digits are hidden from view. Use for secure PIN entry where visual privacy is important.
   * @default true
   */
  masked?: boolean;
  /**
   * The maximum length of the PIN (4-10 digits). Use to limit PIN length based on your security policies or authentication system constraints.
   * @default 6
   */
  maxPinLength?: PinLength;
  /**
   * The minimum length of the PIN (4-10 digits). Use to enforce PIN length requirements based on your security policies or authentication system requirements.
   * @default 4
   */
  minPinLength?: PinLength;
  /**
   * The function to be called when the pin pad modal is dismissed. Receives a `PinPadResult` indicating whether PIN entry was completed and the entered PIN if available. Use for handling modal dismissal and processing final PIN results.
   */
  onDismissed?: (event: PinPadResult) => void;
  /**
   * The function to be called when a pin is entered. Use for real-time PIN validation, progress feedback, or implementing custom PIN entry handling logic.
   */
  onPinEntry?: (event: number[]) => void;
  /**
   * The call to action between the entry view and the keypad, consisting of a label and function that returns the pin. Use for custom PIN entry workflows or implementing specific authentication patterns.
   */
  pinPadAction?: PinPadActionType;
  /**
   * The title shown in the modal header. Use to provide context about the PIN entry purpose or identify the specific authentication requirement.
   */
  title?: string;
}

/**
 * Represents the result of a PIN pad interaction, indicating whether PIN entry was completed and providing the entered PIN if available.
 */
export interface PinPadResult {
  /**
   * Whether the PIN entry was completed successfully. When `true`, the user entered a PIN and submitted it (or it was auto-submitted). When `false`, the user canceled the PIN pad modal without completing entry, typically by clicking a cancel button or dismissing the modal.
   */
  completed: boolean;
  /**
   * The entered PIN as an array of individual digits (for example, `[1, 2, 3, 4]` for PIN "1234"). Each element is a number from 0-9. This array's length will be between `minPinLength` and `maxPinLength` inclusive. Only present when `completed` is `true`—when `completed` is `false`, this field is `undefined` since no PIN was entered.
   */
  pin?: number[];
}

/**
 * The PIN is rejected.
 */
export interface PinRejected {
  /**
   * An error message to display when the PIN is rejected, such as Invalid PIN or PIN expired.
   */
  errorMessage?: string;
  /**
   * Whether the PIN should be accepted or rejected.
   */
  result: PinRejectedKind;
}

/**
 * The `result` of a rejected PIN.
 */
export type PinRejectedKind = 'reject';

/**
 * Represents the validation outcome for an entered PIN. Indicates whether the PIN should be accepted or rejected, with optional error messaging for rejected PINs.
 */
export type PinValidationResult = PinAccepted | PinRejected;

export interface PosBlockProps {
  /**
   * The heading to display within the POSBlock.
   *
   * If not provided, the description of the extension will be used when a heading is appropriate.
   */
  heading?: string;
  /**
   * A unique identifier for the element.
   */
  id?: string;
  /**
   * The secondary actions to perform, provided as button or link type elements. Use the `slot="secondary-actions"` attribute to place interactive elements that allow users to take actions related to the block's content.
   */
  secondaryActions?: Slot;
}

/**
 * Options for `shopify.printing.print()`.
 */
export interface PrintOptions {
  /**
   * A printer reference obtained from `getPrinters()`. When provided,
   * the print job is sent directly to this printer without showing
   * a system print dialog.
   *
   * When omitted, the system print dialog is shown, allowing the
   * user to select a printer and configure print settings.
   */
  printer?: Printer;
}

/**
 * A hardware printer available to the device, as returned by `shopify.printing.getPrinters()`.
 */
export interface Printer {
  /**
   * Whether the printer is currently able to accept print jobs.
   */
  connected: boolean;
  /**
   * Unique identifier for this printer.
   */
  id: string;
  /**
   * Human-readable display name (e.g., "Star TSP143" or "Front Counter Printer").
   */
  name: string;
}

/**
 * Represents comprehensive product information including metadata, pricing, variants, and availability. Contains all data needed to display and work with products in the POS interface.
 */
export interface Product {
  /**
   * The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp when the product was created. Use for sorting products by creation date, implementing "new product" features, or tracking product catalog growth over time.
   */
  createdAt: string;
  /**
   * The product's plain text description without HTML formatting. Use for displaying product information in contexts where HTML is not supported or when you need clean text content for processing.
   */
  description: string;
  /**
   * The product's description with HTML formatting preserved. Use when you need to display rich text content with formatting, links, or other HTML elements in your extension interface.
   */
  descriptionHtml: string;
  /**
   * The URL of the product's featured image, if one is set. Returns `undefined` if no featured image is configured. Use for displaying product images in search results, product listings, or detailed product views.
   */
  featuredImage?: string;
  /**
   * Whether the product has any variants currently in stock. Returns `undefined` when inventory information is not available. Use for stock status displays, availability filtering, or implementing out-of-stock product handling.
   */
  hasInStockVariants?: boolean;
  /**
   * Whether the product has only a default variant (no custom options). When `true`, the product doesn't require variant selection. Use to simplify product interfaces and skip variant selection steps for single-variant products.
   */
  hasOnlyDefaultVariant: boolean;
  /**
   * The unique identifier for the product. Use this ID for product-specific operations, API calls, or linking to product details. This ID is consistent across all Shopify systems and can be used for external integrations.
   */
  id: number;
  /**
   * Whether this product is a gift card. Gift cards have special handling requirements and different business logic. Use to implement gift card-specific workflows, validation, or display special gift card interfaces.
   */
  isGiftCard: boolean;
  /**
   * The highest price among all product variants, formatted as a string. Use for displaying price ranges, implementing price-based filtering, or showing complete pricing information for products with multiple variants.
   */
  maxVariantPrice: string;
  /**
   * The lowest price among all product variants, formatted as a string. Use for displaying price ranges, implementing price-based filtering, or showing starting prices in product listings.
   */
  minVariantPrice: string;
  /**
   * The total number of variants available for this product. Use to determine whether to show variant selection interfaces, implement variant-specific logic, or optimize variant loading strategies.
   */
  numVariants: number;
  /**
   * The URL of the product on the online store, if available. Returns `undefined` when the product is not published online or the store doesn't have an online presence. Use for linking to online product pages or sharing product information.
   */
  onlineStoreUrl?: string;
  /**
   * An array of product options that define available variant configurations. For example, size and color. Each option includes available values. Use for building variant selection interfaces or understanding product configuration possibilities.
   */
  options: ProductOption[];
  /**
   * The standardized product category classification. Use for product categorization, implementing category-specific business logic, or organizing products by standardized categories.
   */
  productCategory: string;
  /**
   * The product type category as defined by the merchant (For example, "T-Shirt," "Electronics," "Books"). Use for product categorization, filtering, or implementing category-specific business logic.
   */
  productType: string;
  /**
   * An array of tags associated with the product for categorization and organization. Use for product filtering, search enhancement, or implementing tag-based business logic and promotions.
   */
  tags: string[];
  /**
   * The product's display name as configured by the merchant. Use for product listings, search results, and customer-facing displays. This is the primary product identifier that customers will recognize.
   */
  title: string;
  /**
   * The total available inventory across all variants and locations, if tracking is enabled. Returns `undefined` when inventory tracking is disabled. Use for availability checks, stock level displays, or implementing low-stock alerts.
   */
  totalAvailableInventory?: number;
  /**
   * The total inventory count across all variants and locations for this product. Use for inventory management, stock level displays, or implementing low-stock warnings and alerts.
   */
  totalInventory: number;
  /**
   * Whether inventory tracking is enabled for this product. When `false`, inventory quantities may not be accurate or meaningful. Use to determine whether to display inventory information or implement inventory-based business logic.
   */
  tracksInventory: boolean;
  /**
   * The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp when the product was last updated. Use for cache invalidation, tracking recent changes, or implementing "recently updated" product features.
   */
  updatedAt: string;
  /**
   * An array of all product variants associated with this product. Each variant contains detailed information including pricing, inventory, and options. Use for building variant selectors, displaying inventory information, or implementing variant-specific functionality.
   */
  variants: ProductVariant[];
  /**
   * The product's vendor or brand name as configured by the merchant. Use for filtering products by brand, displaying vendor information, or organizing products by supplier.
   */
  vendor: string;
  /**
   * Indicates whether this product or line item has selling plan groups (subscription options) available. When `true`, the product offers subscription or recurring payment options that customers can select. When `false`, the product is only available for one-time purchase without subscription options.
   */
  hasSellingPlanGroups?: boolean;
  /**
   * Indicates whether this product or line item requires a selling plan (subscription) to be purchased. When `true`, the customer must select a subscription or payment plan before adding to cart. When `false`, the item can be purchased as a one-time purchase without a selling plan.
   */
  requiresSellingPlan?: boolean;
}

/**
 * Represents the result of a bulk product lookup. Contains successfully found products and identifiers for products that were not found.
 */
export interface ProductMultipleResourceResult {
  /**
   * The products that were fetched using the IDs provided.
   */
  fetchedResources: Product[];
  /**
   * The IDs for which a product was not found.
   */
  idsForResourcesNotFound: number[];
}

/**
 * Represents a product option definition showing one of the configurable attributes for a product (like Size, Color, Material) along with all the possible values customers can choose from. Products can have up to 3 options.
 */
export interface ProductOption {
  /**
   * The unique numeric identifier for this product option configuration. This ID identifies the option definition itself (not a specific option value or variant). Commonly used for option-specific operations, tracking option configurations, or linking options in external systems.
   */
  id: number;
  /**
   * The option category name (for example, "Size", "Color", "Material", "Style", "Flavor"). This is the attribute or dimension along which the product varies. Each product can have up to 3 option names, and each option name can have multiple values. The name is visible to customers in variant selection interfaces. Commonly used for displaying option labels in variant selectors ("Select Size:", "Choose Color:"), building dynamic product configuration UI, or organizing product variations by attribute type.
   */
  name: string;
  /**
   * An array of all available values for this option that customers can choose from (for example, `["Small", "Medium", "Large", "X-Large"]` for a Size option, or `["Red", "Blue", "Green", "Black"]` for a Color option). The order of values in this array typically represents the display order in variant selectors. Each combination of option values across all options creates a unique variant. For example, a product with Size: [Small, Large] and Color: [Red, Blue] would have 4 variants (Small/Red, Small/Blue, Large/Red, Large/Blue). Commonly used for building variant selection dropdowns, radio buttons, or swatches, validating user selections, or displaying all available choices for an attribute.
   */
  optionValues: string[];
  /**
   * The unique numeric identifier of the parent product to which this option belongs. This links the option definition back to the product it configures. Commonly used for linking options to their parent product, organizing options by product, or implementing product-level option management.
   */
  productId: number;
}

/**
 * Represents the result of a paginated product search. Contains the products returned, pagination cursor, and information about whether more results exist.
 */
export interface ProductPaginatedResult {
  /**
   * Whether there is another page of products that can be fetched.
   */
  hasNextPage: boolean;
  /**
   * The products returned from the search.
   */
  items: Product[];
  /**
   * The cursor of the last product. This can be used to fetch more results.
   */
  lastCursor?: string;
}

/**
 * Specifies the parameters for searching products. Includes query text, pagination options, and sorting preferences for product search operations.
 */
export interface ProductSearchParams {
  /**
   * Specifies the page cursor. Items after this cursor will be returned.
   */
  afterCursor?: string;
  /**
   * Specifies the number of results to be returned in this page. The maximum number of items that will be returned is 50.
   */
  first?: number;
  /**
   * Matches product text and all barcodes assigned to a variant.
   */
  queryString?: string;
  /**
   * Specifies the order in which products should be sorted. When a `queryString` is provided, sortType will not have any effect, as the results will be returned in order by relevance to the `queryString`.
   */
  sortType?: ProductSortType;
}

/**
 * The order in which product search results are sorted.
 */
export type ProductSortType = 'RECENTLY_ADDED' | 'RECENTLY_ADDED_ASCENDING' | 'ALPHABETICAL_A_TO_Z' | 'ALPHABETICAL_Z_TO_A';

/**
 * Represents a specific variant of a product with its own SKU, price, and inventory. Contains variant-specific attributes including options, availability, and identification data.
 */
export interface ProductVariant {
  /**
   * The variant's primary barcode, if set.
   * @deprecated As of API version 2027-01. Use `barcodes` instead.
   */
  barcode?: string;
  /**
   * The variant's compare-at price (original or MSRP price) formatted as a string, if set. Returns `undefined` when no compare-at price is configured. Use for displaying discounts, sale pricing, or savings calculations.
   */
  compareAtPrice?: string;
  /**
   * The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp when the product variant was created. Use for sorting variants by creation date, implementing "new product" features, or tracking product catalog changes over time.
   */
  createdAt: string;
  /**
   * The variant's formatted display name for user interfaces. This may differ from the title and is optimized for display purposes. Use for customer-facing variant names in product listings, cart items, or receipt displays.
   */
  displayName: string;
  /**
   * Whether this variant currently has inventory in stock. Returns `undefined` when inventory information is not available. Use for stock status displays, availability checks, or filtering in-stock variants.
   */
  hasInStockVariants?: boolean;
  /**
   * The unique identifier for the product variant. Use this ID for variant-specific operations, cart additions, or inventory lookups. This ID is consistent across all Shopify systems.
   */
  id: number;
  /**
   * The URL of the variant-specific image, if one is configured. Returns `undefined` when no variant image is set. Use for displaying variant-specific images in selection interfaces or product galleries.
   */
  image?: string;
  /**
   * The total inventory quantity across all locations for this variant, if available. Returns `undefined` when this information is not available. Use for comprehensive inventory views, transfer planning, or multi-location inventory management.
   */
  inventoryAtAllLocations?: number;
  /**
   * The inventory quantity available at the current POS location, if inventory tracking is enabled. Returns `undefined` when inventory tracking is disabled. Use for location-specific inventory displays, stock availability checks, or local inventory management.
   */
  inventoryAtLocation?: number;
  /**
   * Whether inventory tracking is enabled for this specific variant. When `false`, inventory quantities may not be accurate. Use to determine whether to display inventory information or implement inventory-based business logic for this variant.
   */
  inventoryIsTracked: boolean;
  /**
   * The inventory policy for this variant, either "DENY" (prevent sales when out of stock) or "CONTINUE" (allow sales when out of stock). Use to implement inventory validation logic and determine whether to allow purchases of out-of-stock items.
   */
  inventoryPolicy: ProductVariantInventoryPolicy;
  /**
   * An array of option name-value pairs that define this variant's configuration. For example, `[{name: "Size," value: "Large"}, {name: "Color," value: "Blue"}]`. Returns `undefined` for products with only default variants. Use for displaying variant options, building variant selectors, or implementing variant-based logic.
   */
  options?: ProductVariantOption[];
  /**
   * The variant's position order within the product's variant list. Use for maintaining consistent variant ordering in selection interfaces or implementing custom variant sorting logic.
   */
  position: number;
  /**
   * The variant's selling price formatted as a string. Use for price displays, cart calculations, or implementing pricing logic. This represents the current selling price for the variant.
   */
  price: string;
  /**
   * Reference to the parent Product object that this variant belongs to. Returns `undefined` in some contexts to avoid circular references. Use when you need access to product-level information from a variant context.
   */
  product?: Product;
  /**
   * The ID of the parent product that this variant belongs to. Use for linking variants back to their parent product, implementing product-level operations, or organizing variants by product.
   */
  productId: number;
  /**
   * The variant's Stock Keeping Unit (SKU) identifier, if configured. Returns `undefined` when no SKU is set. Use for inventory management, product identification, or integration with external systems that use SKU-based tracking.
   */
  sku?: string;
  /**
   * Whether this variant is subject to tax calculations. Use for tax computation logic, pricing displays, or implementing tax-exempt product handling.
   */
  taxable: boolean;
  /**
   * The variant's display title, typically showing the option combinations. For example, `"Large / Blue"`. Use for variant selection interfaces, cart displays, or anywhere users need to distinguish between variants.
   */
  title: string;
  /**
   * The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp when the product variant was last updated. Use for cache invalidation, tracking recent changes, or implementing "recently updated" product features.
   */
  updatedAt: string;
  /**
   * Up to 20 barcodes, with the primary first when present and the rest sorted case-insensitively.
   * Excludes empty values and case-insensitive duplicates. Returns `[]` when none are assigned.
   *
   * @example [{value: '012345678905'}, {value: 'ADDITIONAL'}]
   */
  barcodes: ProductVariantBarcode[];
}

/**
 * A barcode assigned to a product variant.
 */
export interface ProductVariantBarcode {
  /**
   * The barcode value.
   */
  value: string;
}

/**
 * The inventory policy determining whether sales can continue when a variant has no inventory available:
 * - `'DENY'`: Sales are prevented when inventory reaches zero. Customers can't purchase out-of-stock variants. The "Add to cart" action is disabled or shows "Out of stock". This is the default and recommended policy for most physical products to prevent overselling.
 * - `'CONTINUE'`: Sales are allowed even when inventory is zero or negative. Customers can purchase out-of-stock variants, creating backorders. This enables pre-orders, made-to-order products, or drop-shipped items where inventory tracking is less critical.
 */
export type ProductVariantInventoryPolicy = 'DENY' | 'CONTINUE';

/**
 * Represents the result of a bulk product variant lookup. Contains successfully found variants and identifiers for variants that were not found.
 */
export interface ProductVariantMultipleResourceResult {
  /**
   * The product variants that were fetched using the IDs provided.
   */
  fetchedResources: ProductVariant[];
  /**
   * The IDs for which a product variant was not found.
   */
  idsForResourcesNotFound: number[];
}

/**
 * Represents a single option selection for a product variant, showing one chosen value from a product's configuration options. For example, if a product has Size and Color options, a variant might have one option for Size=Large and another for Color=Blue.
 */
export interface ProductVariantOption {
  /**
   * The option category name (for example, "Size", "Color", "Material", "Style", "Flavor"). This is the attribute or dimension along which the product varies. Each product can have up to 3 option names, and each option name can have multiple values. The name is visible to customers in variant selection interfaces. Commonly used for displaying option labels in variant selectors ("Select Size:", "Choose Color:"), building dynamic product configuration UI, or organizing product variations by attribute type.
   */
  name: string;
  /**
   * The selected value for this option that defines this specific variant (for example, "Large", "Blue", "Cotton", "V-Neck"). This is the specific choice from the available option values that characterizes this variant. For example, if `name` is "Size", the `value` might be "Large" or "Small". Values are set at the variant level—each variant has a unique combination of option values. Commonly used for displaying the variant's configuration ("Size: Large, Color: Blue"), building variant selection dropdowns, or matching user selections to variants.
   */
  value: string;
}

/**
 * Represents the result of a paginated product variant query. Contains the variants returned, pagination cursor, and information about whether more results exist.
 */
export interface ProductVariantPaginatedResult {
  /**
   * Whether there is another page of variants that can be fetched.
   */
  hasNextPage: boolean;
  /**
   * The product variants returned from the query.
   */
  items: ProductVariant[];
  /**
   * The cursor of the last variant. This can be used to fetch more results.
   */
  lastCursor?: string;
}

export interface QrCodeProps {
  /**
   * The content to be encoded in the QR code, which can be any string such as a URL, email address, plain text, etc.
   * Specific string formatting can trigger actions on the user's device when scanned, like opening geolocation
   * coordinates on a map, opening a preferred app or app store entry, preparing an email, text message, and more.
   */
  content?: string;
  /**
   * A unique identifier for the element.
   */
  id?: string;
}

/**
 * The transaction a receipt target renders: a completed sale, return, or exchange, or a reprint of an earlier receipt. Narrow on `transactionType` to access per-type fields.
 */
export type ReceiptTransaction = SaleCompleteEvent | ReturnCompleteEvent | ExchangeCompleteEvent | ReprintReceiptData;

/**
 * Defines the data structure for receipt reprint requests.
 */
export interface ReprintReceiptData {
  /**
   * The remaining balance still owed on this transaction as a `Money` object. Typically `{amount: 0, currency: "USD"}` for fully paid transactions. A positive balance indicates partial payment or layaway scenarios. A negative balance indicates overpayment, where change should be returned to the customer. Calculated as: `grandTotal` plus any `cashRoundingAdjustment`, minus the sum of all payment amounts. In a split payment where an earlier cash payment already gave change, a balance that is still unpaid is reported as a positive amount without subtracting that change.
   */
  balanceDue: Money;
  /**
   * The customer information if this transaction is associated with a customer account. Contains the customer ID for linking to customer records. Returns `undefined` for guest transactions where no customer was selected or when the transaction doesn't support customer association.
   */
  customer?: Customer;
  /**
   * An array of all discounts applied to this transaction, including cart-level discounts, automatic discounts, and discount codes. Each discount entry contains the discount amount, type, and description. Returns `undefined` or empty array when no discounts were applied. The sum of discount amounts reduces the final transaction total.
   */
  discounts?: Discount[];
  /**
   * The final total amount the customer pays for this transaction as a `Money` object. This includes all line items, shipping charges, taxes, and accounts for all discounts. This is the amount that must be tendered through payment methods. Calculated as: subtotal + taxTotal + shipping - discounts.
   */
  grandTotal: Money;
  /**
   * The unique numeric identifier for the Shopify order created by this transaction. This ID links the POS transaction to the order record in Shopify's system and can be used for order lookups, tracking, and API operations. Returns `undefined` for transactions that don't create orders (for example, reprints) or when order creation is pending.
   */
  orderId?: number;
  /**
   * An array of all payment methods used to complete this transaction. Each payment entry specifies the payment type (for example, cash, credit card), amount, and currency. For cash payments on sales, the amount is the cash the customer handed over, so it can exceed the amount owed. Multiple entries indicate split payments where the customer paid using multiple methods (for example, part cash, part credit card). The sum of all payment amounts should equal or exceed the `grandTotal` plus any `cashRoundingAdjustment`.
   */
  paymentMethods: Payment[];
  /**
   * An array of shipping charges applied to this transaction. Each shipping line represents a shipping method with its price and associated taxes. Multiple entries can exist when different shipping methods apply to different items or when combining shipping with pickup. Returns `undefined` or empty array for transactions with no shipping charges (for example, in-store purchases, digital products).
   */
  shippingLines?: ShippingLine[];
  /**
   * The subtotal amount before taxes and after discounts are applied, as a `Money` object. This represents the sum of all line item prices (quantity × unit price) minus any discounts, but before tax is added. This is the taxable base amount for most tax calculations.
   */
  subtotal: Money;
  /**
   * An array of individual tax lines showing the detailed tax breakdown by jurisdiction and tax type. Each tax line represents a specific tax (for example, state tax, federal tax, VAT, GST) with its rate and calculated amount. Multiple tax lines can apply to a single transaction based on location, product taxability, and tax rules. Returns `undefined` or empty array for tax-exempt transactions or when detailed tax breakdown isn't available.
   */
  taxLines?: TaxLine[];
  /**
   * The total tax amount charged on this transaction as a `Money` object. This is the sum of all tax lines and represents the combined tax from all applicable tax jurisdictions and rules. Tax calculations are based on the location, products, customer, and tax settings configured in Shopify.
   */
  taxTotal: Money;
  /**
   * The transaction type identifier, always 'Reprint' for reprint transactions.
   */
  transactionType: ReprintReceiptKind;
  /**
   * The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp when the transaction was executed and completed (for example, `"2024-05-15T14:30:00Z"`). This marks the exact moment the transaction was finalized, payment was processed, and the order was created. Commonly used for transaction history, chronological sorting, reporting, audit trails, and synchronization with external systems.
   */
  executedAt: string;
  /**
   * An array of line items included in the transaction.
   */
  lineItems: OrderLineItem[];
  /**
   * The exchange ID if the return is part of an exchange transaction.
   */
  exchangeId?: number;
  /**
   * An array of line items added to the customer in the exchange.
   */
  lineItemsAdded?: LineItem[];
  /**
   * An array of line items removed from the customer in the exchange.
   */
  lineItemsRemoved?: LineItem[];
  /**
   * The refund ID if a refund was issued for the return.
   */
  refundId?: number;
  /**
   * The return ID for the completed return transaction.
   */
  returnId?: number;
  /**
   * The tip amount added to this transaction as a `Money` object. This represents the gratuity the customer chose to add on top of the grand total, typically for service-based businesses or hospitality transactions. Tipping can be enabled through POS settings and may be added as a percentage or fixed amount. Returns `undefined` when no tip was added or when tipping is not enabled for the transaction.
   */
  tipAmount?: Money;
  /**
   * The cash rounding adjustment applied to this transaction as a `Money` object. Positive when the cash total was rounded up and negative when it was rounded down. Returns `undefined` when no cash rounding adjustment was applied.
   */
  cashRoundingAdjustment?: Money;
  /**
   * The source identifier POS assigned to this transaction. Matches the `sourceIdentifier` of the order this transaction belongs to. Returns `undefined` when POS didn't assign one.
   */
  sourceIdentifier?: string;
  /**
   * Whether the prices in this transaction include taxes (tax-inclusive pricing), rather than taxes being added on top. Matches the `taxesIncluded` field on the `Order` object in the GraphQL Admin API. Returns `undefined` when this information isn't available.
   */
  taxesIncluded?: boolean;
}

/**
 * The `transactionType` of a receipt reprint.
 */
export type ReprintReceiptKind = 'Reprint';

export interface ResolutionButtonProps {
  /**
   * Sets the action the `commandFor` should take when this clickable is activated:
   * - `--auto`: A default action for the target component
   * - `--show`: Shows the target component
   * - `--hide`: Hides the target component
   * - `--toggle`: Toggles the target component
   */
  command?: ButtonCommand;
  /**
   * The ID of the component to control when this component is activated. Pair with the `command` property to specify what action to perform on the target component. Learn more about the [`commandFor` attribute](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/button#commandfor).
   */
  commandFor?: string;
  /**
   * Disables the button meaning it cannot be clicked or receive focus.
   * @default false
   */
  disabled?: boolean;
  /**
   * A unique identifier for the element.
   */
  id?: string;
  /**
   * Replaces content with a loading indicator while a background action is being performed.
   *
   * This also disables the button.
   * @default false
   */
  loading?: boolean;
  /**
   * An event that's called when the button is activated.
   */
  onClick?: (event: CallbackEvent<'s-button'>) => void;
  /**
   * Sets the tone of the button, based on the intention of the information being conveyed.
   *
   * - `'auto'` - Automatically determines the appropriate tone based on context.
   * - `'neutral'` - The standard tone for general actions and interactions.
   * - `'caution'` - Indicates actions that require careful consideration.
   * - `'warning'` - Alerts users to potential issues or important information.
   * - `'critical'` - Used for destructive actions like deleting or removing content.
   * @default 'auto'
   */
  tone?: ButtonTone;
  /**
   * Changes the visual appearance of the button.
   * - `auto`: Automatically determines the button variant based on its context.
   * - `primary`: Creates a prominent call-to-action button with high visual emphasis for the most important action on a screen.
   * - `secondary`: Provides a less prominent button appearance for supporting actions and secondary interactions.
   * @default 'auto'
   */
  variant?: ResolutionButtonVariant;
}

/**
 * The Button variants available on validation resolution targets.
 */
export type ResolutionButtonVariant = 'auto' | 'secondary';

/**
 * Runs when staff advance the resolution flow. Return a promise to have POS
 * wait for pending work to finish before it re-runs validation.
 */
export type ResolutionSaveHandler = () => void | Promise<void>;

/**
 * A completed return.
 */
export interface ReturnCompleteEvent {
  /**
   * The remaining balance still owed on this transaction as a `Money` object. Typically zero for fully paid transactions. A positive balance indicates partial payment or layaway scenarios. A negative balance indicates overpayment, where change should be returned to the customer. Calculated as: `grandTotal` plus any `cashRoundingAdjustment`, minus the sum of all payment amounts. In a split payment where an earlier cash payment already gave change, a balance that is still unpaid is reported as a positive amount without subtracting that change.
   */
  balanceDue: Money;
  /**
   * The customer information if this transaction is associated with a customer account. Contains the customer ID for linking to customer records. Returns `undefined` for guest transactions where no customer was selected or when the transaction doesn't support customer association.
   */
  customer?: Customer;
  /**
   * An array of all discounts applied to this transaction, including cart-level discounts, automatic discounts, and discount codes. Each discount entry contains the discount amount, type, and description. Empty when no discounts were applied. The sum of discount amounts reduces the final transaction total.
   */
  discounts: Discount[];
  /**
   * The exchange ID when this return is the gift-card side of an exchange;
   * `undefined` for standalone returns.
   */
  exchangeId?: number;
  /**
   * The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp when the transaction was executed and completed (for example, `"2024-05-15T14:30:00Z"`). This marks the exact moment the transaction was finalized, payment was processed, and the order was created. Commonly used for transaction history, chronological sorting, reporting, audit trails, and synchronization with external systems.
   */
  executedAt: string;
  /**
   * The final total amount the customer pays for this transaction as a `Money` object. This includes all line items, shipping charges, taxes, and accounts for all discounts. This is the amount that must be tendered through payment methods. Calculated as: subtotal + taxTotal + shipping - discounts.
   */
  grandTotal: Money;
  /**
   * An array of line items included in the return transaction.
   */
  lineItems: LineItem[];
  /**
   * The unique numeric identifier for the Shopify order created by this transaction. This ID links the POS transaction to the order record in Shopify's system and can be used for order lookups, tracking, and API operations. Returns `undefined` when order creation is pending.
   */
  orderId?: number;
  /**
   * An array of all payment methods used to complete this transaction. Each payment entry specifies the payment type (for example, cash, credit card), amount, and currency. For cash payments on sales, the amount is the cash the customer handed over, so it can exceed the amount owed. Multiple entries indicate split payments where the customer paid using multiple methods (for example, part cash, part credit card). The sum of all payment amounts should equal or exceed the `grandTotal` plus any `cashRoundingAdjustment`.
   */
  paymentMethods: Payment[];
  /**
   * The refund ID. `undefined` when the return did not issue a refund
   * (for example, store-credit-only returns).
   */
  refundId?: number;
  /**
   * The return ID for the completed return transaction.
   */
  returnId?: number;
  /**
   * An array of shipping charges applied to this transaction. Each shipping line represents a shipping method with its price and associated taxes. Multiple entries can exist when different shipping methods apply to different items or when combining shipping with pickup. Empty for transactions with no shipping charges (for example, in-store purchases, digital products).
   */
  shippingLines: ShippingLine[];
  /**
   * The subtotal amount before taxes and after discounts are applied, as a `Money` object. This represents the sum of all line item prices (quantity × unit price) minus any discounts, but before tax is added. This is the taxable base amount for most tax calculations.
   */
  subtotal: Money;
  /**
   * An array of individual tax lines showing the detailed tax breakdown by jurisdiction and tax type. Each tax line represents a specific tax (for example, state tax, federal tax, VAT, GST) with its rate and calculated amount. Multiple tax lines can apply to a single transaction based on location, product taxability, and tax rules. Empty for tax-exempt transactions or when detailed tax breakdown isn't available.
   */
  taxLines: TaxLine[];
  /**
   * The total tax amount charged on this transaction as a `Money` object. This is the sum of all tax lines and represents the combined tax from all applicable tax jurisdictions and rules. Tax calculations are based on the location, products, customer, and tax settings configured in Shopify.
   */
  taxTotal: Money;
  /**
   * The tip amount added to this transaction as a `Money` object. This represents the gratuity the customer chose to add on top of the grand total, typically for service-based businesses or hospitality transactions. Tipping can be enabled through POS settings and may be added as a percentage or fixed amount. Returns `undefined` when no tip was added or when tipping is not enabled for the transaction.
   */
  tipAmount?: Money;
  /**
   * The transaction type identifier indicating which kind of transaction was completed (for example, `'Sale'` for new purchases, `'Return'` for refunds, `'Exchange'` for item swaps). Narrow on this field to access transaction-type-specific properties.
   */
  transactionType: ReturnCompleteKind;
  /**
   * The cash rounding adjustment applied to this transaction as a `Money` object. Positive when the cash total was rounded up and negative when it was rounded down. Returns `undefined` when no cash rounding adjustment was applied.
   */
  cashRoundingAdjustment?: Money;
  /**
   * The source identifier POS assigned to this transaction. Matches the `sourceIdentifier` of the order this transaction belongs to. Returns `undefined` when POS didn't assign one.
   */
  sourceIdentifier?: string;
  /**
   * Whether the prices in this transaction include taxes (tax-inclusive pricing), rather than taxes being added on top. Matches the `taxesIncluded` field on the `Order` object in the GraphQL Admin API. Returns `undefined` when this information isn't available.
   */
  taxesIncluded?: boolean;
}

/**
 * The `transactionType` of a completed return.
 */
export type ReturnCompleteKind = 'Return';

/**
 * An item selected for return. Staff choose the items, quantities, reasons and restocking in POS, so extensions can only read them.
 */
export interface ReturnLineItem {
  /**
   * Whether the item can be restocked.
   */
  canRestock: boolean;
  /**
   * The original order line item. Its `quantity` is the quantity originally ordered, when POS knows it. Its `price` already includes the line's discounts, except discount codes, and `discounts` lists them all.
   */
  lineItem: ReturnedOrderLineItem;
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
   * Identifies the returned item.
   */
  uuid: string;
}

/**
 * A return reason from Shopify's return reason library.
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
 * The original order line item of an item selected for return: a `LineItem` whose `quantity` is the quantity originally ordered, when POS knows it.
 */
export interface ReturnedOrderLineItem {
  /**
   * The staff member 'ID' attributed to this line item. Returns 'undefined' if no staff attribution is set. Use for commission tracking and performance analytics.
   */
  attributedUserId?: number;
  /**
   * Bundle components for this line item. Only present for [product bundles](/docs/apps/build/product-merchandising/bundles). Each component represents an individual item within the bundle with its own tax information.
   */
  components?: LineItemComponent[];
  /**
   * An array of discount allocations applied to this line item, providing detailed breakdown of how discounts are distributed. Returns 'undefined' if no allocations exist. Use for enhanced discount tracking and reporting.
   */
  discountAllocations?: DiscountAllocation[];
  /**
   * An array of discounts applied to this line item. Empty array if no discounts are active. Use for displaying line item savings and discount details.
   */
  discounts: Discount[];
  /**
   * Determines whether this line item has selling plan groups (subscription options) available. Returns 'undefined' if selling plan information is unavailable. Use for displaying subscription options.
   */
  hasSellingPlanGroups?: boolean;
  /**
   * Determines whether this line item is a gift card. Gift cards have special handling requirements and business logic. Use for implementing gift card-specific workflows.
   */
  isGiftCard: boolean;
  /**
   * The unit price of the line item. Returns 'undefined' for custom sales without set prices. Use for pricing calculations and displays.
   */
  price?: number;
  /**
   * The product 'ID' this line item represents. Returns 'undefined' for custom sales or non-product items. Use for product-specific operations and linking to product details.
   */
  productId?: number;
  /**
   * The custom key-value properties attached to this line item. Empty object if no properties are set. Use for metadata, customization options, or integration data.
   */
  properties: Record<string, string>;
  /**
   * The quantity originally ordered. Returns 'undefined' when POS doesn't know it.
   */
  quantity?: number;
  /**
   * Determines whether this line item requires a selling plan (subscription) to be purchased. Returns 'undefined' if selling plan information is unavailable. Use for implementing subscription-based product handling.
   */
  requiresSellingPlan?: boolean;
  /**
   * The currently selected selling plan for this line item. Returns 'undefined' if no selling plan is applied. Contains selling plan details including 'ID', name, and delivery intervals. Use for subscription management and recurring purchase functionality.
   */
  sellingPlan?: SellingPlan;
  /**
   * The Stock Keeping Unit (SKU) identifier for this line item. Returns 'undefined' if no SKU is configured. Use for inventory tracking and product identification.
   */
  sku?: string;
  /**
   * An array of tax lines applied to this line item, containing tax amounts and rates. Use for detailed tax reporting and compliance.
   */
  taxLines: TaxLine[];
  /**
   * Determines whether this line item is subject to tax calculations. Use for tax computation, compliance, and pricing displays.
   */
  taxable: boolean;
  /**
   * The display title of the line item. Returns 'undefined' for items without titles. Use for customer-facing displays and cart item identification.
   */
  title?: string;
  /**
   * The unique identifier for this line item within the cart. Use for line item-specific operations like updates, removals, or property modifications.
   */
  uuid: string;
  /**
   * The product variant 'ID' this line item represents. Returns 'undefined' for custom sales or non-variant items. Use for variant-specific operations and product details.
   */
  variantId?: number;
  /**
   * The vendor or brand name for this line item. Returns 'undefined' if no vendor is set. Use for vendor-specific displays and organization.
   */
  vendor?: string;
}

/**
 * A completed sale.
 */
export interface SaleCompleteEvent {
  /**
   * The remaining balance still owed on this transaction as a `Money` object. Typically zero for fully paid transactions. A positive balance indicates partial payment or layaway scenarios. A negative balance indicates overpayment, where change should be returned to the customer. Calculated as: `grandTotal` plus any `cashRoundingAdjustment`, minus the sum of all payment amounts. In a split payment where an earlier cash payment already gave change, a balance that is still unpaid is reported as a positive amount without subtracting that change.
   */
  balanceDue: Money;
  /**
   * The customer information if this transaction is associated with a customer account. Contains the customer ID for linking to customer records. Returns `undefined` for guest transactions where no customer was selected or when the transaction doesn't support customer association.
   */
  customer?: Customer;
  /**
   * An array of all discounts applied to this transaction, including cart-level discounts, automatic discounts, and discount codes. Each discount entry contains the discount amount, type, and description. Empty when no discounts were applied. The sum of discount amounts reduces the final transaction total.
   */
  discounts: Discount[];
  /**
   * The UUID of the draft order's checkout. Set when the sale originated from
   * a draft order; `undefined` otherwise.
   */
  draftCheckoutUuid?: string;
  /**
   * The [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp when the transaction was executed and completed (for example, `"2024-05-15T14:30:00Z"`). This marks the exact moment the transaction was finalized, payment was processed, and the order was created. Commonly used for transaction history, chronological sorting, reporting, audit trails, and synchronization with external systems.
   */
  executedAt: string;
  /**
   * The final total amount the customer pays for this transaction as a `Money` object. This includes all line items, shipping charges, taxes, and accounts for all discounts. This is the amount that must be tendered through payment methods. Calculated as: subtotal + taxTotal + shipping - discounts.
   */
  grandTotal: Money;
  /**
   * An array of line items included in the sale transaction.
   */
  lineItems: LineItem[];
  /**
   * The unique numeric identifier for the Shopify order created by this transaction. This ID links the POS transaction to the order record in Shopify's system and can be used for order lookups, tracking, and API operations. Returns `undefined` when order creation is pending.
   */
  orderId?: number;
  /**
   * An array of all payment methods used to complete this transaction. Each payment entry specifies the payment type (for example, cash, credit card), amount, and currency. For cash payments on sales, the amount is the cash the customer handed over, so it can exceed the amount owed. Multiple entries indicate split payments where the customer paid using multiple methods (for example, part cash, part credit card). The sum of all payment amounts should equal or exceed the `grandTotal` plus any `cashRoundingAdjustment`.
   */
  paymentMethods: Payment[];
  /**
   * An array of shipping charges applied to this transaction. Each shipping line represents a shipping method with its price and associated taxes. Multiple entries can exist when different shipping methods apply to different items or when combining shipping with pickup. Empty for transactions with no shipping charges (for example, in-store purchases, digital products).
   */
  shippingLines: ShippingLine[];
  /**
   * The subtotal amount before taxes and after discounts are applied, as a `Money` object. This represents the sum of all line item prices (quantity × unit price) minus any discounts, but before tax is added. This is the taxable base amount for most tax calculations.
   */
  subtotal: Money;
  /**
   * An array of individual tax lines showing the detailed tax breakdown by jurisdiction and tax type. Each tax line represents a specific tax (for example, state tax, federal tax, VAT, GST) with its rate and calculated amount. Multiple tax lines can apply to a single transaction based on location, product taxability, and tax rules. Empty for tax-exempt transactions or when detailed tax breakdown isn't available.
   */
  taxLines: TaxLine[];
  /**
   * The total tax amount charged on this transaction as a `Money` object. This is the sum of all tax lines and represents the combined tax from all applicable tax jurisdictions and rules. Tax calculations are based on the location, products, customer, and tax settings configured in Shopify.
   */
  taxTotal: Money;
  /**
   * The tip amount added to this transaction as a `Money` object. This represents the gratuity the customer chose to add on top of the grand total, typically for service-based businesses or hospitality transactions. Tipping can be enabled through POS settings and may be added as a percentage or fixed amount. Returns `undefined` when no tip was added or when tipping is not enabled for the transaction.
   */
  tipAmount?: Money;
  /**
   * The transaction type identifier indicating which kind of transaction was completed (for example, `'Sale'` for new purchases, `'Return'` for refunds, `'Exchange'` for item swaps). Narrow on this field to access transaction-type-specific properties.
   */
  transactionType: SaleCompleteKind;
  /**
   * The cash rounding adjustment applied to this transaction as a `Money` object. Positive when the cash total was rounded up and negative when it was rounded down. Returns `undefined` when no cash rounding adjustment was applied.
   */
  cashRoundingAdjustment?: Money;
  /**
   * The source identifier POS assigned to this transaction. Matches the `sourceIdentifier` of the order this transaction belongs to. Returns `undefined` when POS didn't assign one.
   */
  sourceIdentifier?: string;
  /**
   * Whether the prices in this transaction include taxes (tax-inclusive pricing), rather than taxes being added on top. Matches the `taxesIncluded` field on the `Order` object in the GraphQL Admin API. Returns `undefined` when this information isn't available.
   */
  taxesIncluded?: boolean;
}

/**
 * The `transactionType` of a completed sale.
 */
export type SaleCompleteKind = 'Sale';

/**
 * Dispatched once for each successful scan captured by a camera, external,
 * or embedded scanner. Every event carries a decoded `data` value and its
 * `source`; no event is dispatched for initial or empty scanner state.
 *
 * The event is delivered only after POS has finished handling the scan
 * itself.
 *
 * @example
 * ```ts
 * shopify.addEventListener('scan', (event) => {
 *   handleScan(event.data, event.source);
 * });
 * ```
 */
export interface ScanEvent {
  /**
   * The decoded string captured by the scan. Contains the scanned barcode, QR code, or other scannable data. Always present: an event is only dispatched for a successful scan.
   */
  data: string;
  /**
   * The scanner source that captured the scan. One of the following scanner types:
   *
   * • `'camera'` - Built-in device camera used for scanning
   * • `'external'` - External scanner hardware connected to the device
   * • `'embedded'` - Embedded scanner hardware built into the device
   */
  source: ScannerSource;
  /**
   * The event name.
   */
  type: ScanEventKind;
}

/**
 * The name of the `scan` event.
 */
export type ScanEventKind = 'scan';

/**
 * The scanner source the POS device supports.
 */
export type ScannerSource = 'camera' | 'external' | 'embedded';

/**
 * Represents the data from a scanner event. Contains the scanned string data and the hardware source that captured the scan.
 */
export interface ScannerSubscriptionResult {
  /**
   * The string data from the last scanner event received. Contains the scanned barcode, QR code, or other scannable data. Returns `undefined` when no scan data is available. Use to process scanned content and implement scan-based business logic.
   */
  data?: string;
  /**
   * The scanning source from which the scan event came. Returns one of the following scanner types:
   *
   * • `'camera'` - Built-in device camera used for scanning
   * • `'external'` - External scanner hardware connected to the device
   * • `'embedded'` - Embedded scanner hardware built into the device
   */
  source?: ScannerSource;
}

export interface ScrollBoxProps {
  /**
   * The block size of the scrollable container. Auto automatically sizes based on the container's content and available space.
   * @default 'auto'
   */
  blockSize?: SizeUnitsOrAuto;
  /**
   * A unique identifier for the element.
   */
  id?: string;
  /**
   * The inline size of the scrollable container. Auto automatically sizes based on the container's content and available space.
   * @default 'auto'
   */
  inlineSize?: SizeUnitsOrAuto;
  /**
   * The maximum block size constraint for the scrollable container.
   * @default 'none'
   */
  maxBlockSize?: SizeUnitsOrNone;
  /**
   * The maximum inline size constraint for the scrollable container.
   * @default 'none'
   */
  maxInlineSize?: SizeUnitsOrNone;
  /**
   * The minimum block size constraint for the scrollable container.
   * @default '0'
   */
  minBlockSize?: SizeUnits;
  /**
   * The minimum inline size constraint for the scrollable container.
   * @default '0'
   */
  minInlineSize?: SizeUnits;
  /**
   * The padding applied to all edges of the scrollable container. Supports [1-to-4-value syntax](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Cascade/Shorthand_properties#edges_of_a_box) using flow-relative values in the order:
   *
   * - 4 values: `block-start inline-end block-end inline-start`
   * - 3 values: `block-start inline block-end`
   * - 2 values: `block inline`
   *
   * For example:
   *
   * - `large` means block-start, inline-end, block-end and inline-start paddings are `large`.
   * - `large none` means block-start and block-end paddings are `large`, inline-start and inline-end paddings are `none`.
   * - `large none large` means block-start padding is `large`, inline-end padding is `none`, block-end padding is `large` and inline-start padding is `none`.
   * - `large none large small` means block-start padding is `large`, inline-end padding is `none`, block-end padding is `large` and inline-start padding is `small`.
   *
   * An `auto` value inherits the default padding from the closest container that has removed its usual padding.
   * @default 'none'
   */
  padding?: PaddingShorthand;
  /**
   * The block-axis padding for the scrollable container. Overrides the block value of the `padding` property.
   * @default ''
   */
  paddingBlock?: PaddingAxisShorthand;
  /**
   * The block-end padding for the scrollable container. Overrides the block-end value of the `paddingBlock` property.
   * @default ''
   */
  paddingBlockEnd?: PaddingKeywordOrEmpty;
  /**
   * The block-start padding for the scrollable container. Overrides the block-start value of the `paddingBlock` property.
   * @default ''
   */
  paddingBlockStart?: PaddingKeywordOrEmpty;
  /**
   * The inline-axis padding for the scrollable container. Supports two-value syntax where `large none` sets inline-start to `large` and inline-end to `none`. Overrides the inline value of the `padding` property.
   * @default ''
   */
  paddingInline?: PaddingAxisShorthand;
  /**
   * The inline-end padding for the scrollable container. Overrides the inline-end value of the `paddingInline` property.
   * @default ''
   */
  paddingInlineEnd?: PaddingKeywordOrEmpty;
  /**
   * The inline-start padding for the scrollable container. Overrides the inline-start value of the `paddingInline` property.
   * @default ''
   */
  paddingInlineStart?: PaddingKeywordOrEmpty;
}

export interface SearchFieldProps {
  /**
   * Disables the field, disallowing any interaction.
   * @default false
   */
  disabled?: boolean;
  /**
   * A unique identifier for the element.
   */
  id?: string;
  /**
   * Called when the field loses focus.
   */
  onBlur?: (event: CallbackEvent<'s-search-field'>) => void;
  /**
   * Called when the field loses focus after the user changes the value in the field.
   */
  onChange?: (event: CallbackEvent<'s-search-field'>) => void;
  /**
   * Called when the field is focused.
   */
  onFocus?: (event: CallbackEvent<'s-search-field'>) => void;
  /**
   * Called when the user changes the value in the field.
   */
  onInput?: (event: CallbackEvent<'s-search-field'>) => void;
  /**
   * A short hint that describes the expected value of the field.
   */
  placeholder?: string;
  /**
   * The current value for the field. If omitted, the field will be empty.
   */
  value?: string;
}

export interface SectionProps {
  /**
   * A title that describes the content of the section. If omitted and no secondary actions are provided, the section will be rendered without a header.
   */
  heading?: string;
  /**
   * A unique identifier for the element.
   */
  id?: string;
  /**
   * A button element to display in the section heading. Only a single button is supported. Use the `slot="secondary-actions"` attribute to place action elements that relate to the entire section's content.
   */
  secondaryActions?: Slot;
}

/**
 * Represents a selling plan (subscription) associated with a line item, containing delivery schedule and plan identification details.
 */
export interface SellingPlan {
  /**
   * The interval of the selling plan. (DAY, WEEK, MONTH, YEAR).
   */
  deliveryInterval?: string;
  /**
   * The number of intervals between deliveries.
   */
  deliveryIntervalCount?: number;
  /**
   * The fingerprint of the applied selling plan within this cart session. Provided by POS. Not available during refund / exchanges.
   */
  digest?: string;
  /**
   * The unique identifier of the selling plan.
   */
  id: number;
  /**
   * The name of the POS device.
   */
  name: string;
}

/**
 * Defines information about the current POS session.
 */
export interface Session {
  /**
   * The location ID associated with the POS device's current location.
   */
  locationId: number;
  /**
   * The shop domain associated with the shop currently logged into POS.
   */
  shopDomain: string;
  /**
   * The shop ID associated with the shop currently logged into POS.
   */
  shopId: number;
  /**
   * The user ID associated with the Shopify account currently authenticated on POS.
   */
  userId: number;
  /**
   * The [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code associated with the location currently active on POS.
   */
  currency: CurrencyCode;
  /**
   * The version of [the POS app](https://apps.shopify.com/shopify-pos) currently running.
   */
  posVersion: string;
}

/**
 * Specifies the parameters for applying discounts to individual line items. Includes the discount type, value, and reason for audit and reporting purposes.
 */
export interface SetLineItemDiscountInput {
  /**
   * The discount details to apply to the line item. Contains title, type (`'Percentage'` or `'FixedAmount'`), and amount value.
   */
  lineItemDiscount: LineItemDiscount;
  /**
   * The target line item `UUID` for selling plan assignment. Must match an existing line item in the cart.
   */
  lineItemUuid: string;
}

/**
 * Specifies the parameters for adding custom properties to line items. Properties are key-value pairs used for storing metadata, tracking information, or integration data.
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
 * Specifies the parameters for assigning selling plans to line items. Used to add subscription or purchase option configurations to products.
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

/**
 * Represents a shipping charge applied to an order, including the price and applicable taxes.
 */
export interface ShippingLine {
  /**
   * The handle identifier for the shipping method.
   */
  handle?: string;
  /**
   * The price of the shipping as a Money object.
   */
  price: Money;
  /**
   * The display title of the shipping method.
   */
  title?: string;
  /**
   * An array of individual tax lines showing tax breakdown.
   */
  taxLines?: TaxLine[];
}

/**
 * Maps Shopify POS event names to their corresponding payload types.
 *
 * Used as the generic type parameter for `shopify.addEventListener` and
 * `shopify.removeEventListener`.
 */
export interface ShopifyEventMap {
  /**
   * Dispatched when a cash tracking session closes after reconciliation.
   */
  cashtrackingsessioncomplete: CashTrackingSessionCompleteEvent;
  /**
   * Dispatched when a cash tracking session opens.
   */
  cashtrackingsessionstart: CashTrackingSessionStartEvent;
  /**
   * Dispatched when a sale, return, or exchange transaction completes.
   * Narrow on `transactionType` to access per-type fields.
   */
  transactioncomplete: TransactionCompleteEvent;
  /**
   * Dispatched once for each successful scan captured by a camera, external,
   * or embedded scanner, after POS has finished handling the scan itself.
   * Every event carries decoded `data` and its `source`.
   */
  scan: ScanEvent;
}

/**
 * Maps POS interceptable workflow names to their corresponding `Event` types.
 *
 * Used as the generic type parameter for `shopify.intercept`.
 */
export interface ShopifyInterceptMap {
  cartvalidations: CartValidationsEvent;
  paymentvalidations: PaymentValidationsEvent;
}

/**
 * Semantic size options used for spacing, sizing, and component styling.
 */
export type SizeKeyword = 'small-500' | 'small-400' | 'small-300' | 'small-200' | 'small-100' | 'small' | 'base' | 'large' | 'large-100' | 'large-200' | 'large-300' | 'large-400' | 'large-500';

/**
 * A length in pixels or percent, or `0`.
 */
export type SizeUnits = `${number}px` | `${number}%` | '0';

/**
 * A length, or `auto`.
 */
export type SizeUnitsOrAuto = SizeUnits | 'auto';

/**
 * A length, or `none`.
 */
export type SizeUnitsOrNone = SizeUnits | 'none';

/**
 * Spacing values use the semantic size scale and may also remove spacing.
 */
export type SpacingKeyword = 'small-500' | 'small-400' | 'small-300' | 'small-200' | 'small-100' | 'small' | 'base' | 'large' | 'large-100' | 'large-200' | 'large-300' | 'large-400' | 'large-500' | 'none';

/**
 * Spacing values and an empty string, which means there is no override.
 */
export type SpacingKeywordOrEmpty = 'small-500' | 'small-400' | 'small-300' | 'small-200' | 'small-100' | 'small' | 'base' | 'large' | 'large-100' | 'large-200' | 'large-300' | 'large-400' | 'large-500' | 'none' | '';

export interface SpinnerProps {
  /**
   * A label that describes the purpose of the progress. When set,
   * it will be announced to users using assistive technologies and will
   * provide them with more context. Providing an `accessibilityLabel` is
   * recommended if there is no accompanying text describing that something
   * is loading.
   */
  accessibilityLabel?: string;
  /**
   * A unique identifier for the element.
   */
  id?: string;
}

/**
 * Padding of one axis on a Stack: one or two padding values, each of which may be `''`.
 */
export type StackPaddingAxisShorthand = PaddingKeywordOrEmpty | `${PaddingKeywordOrEmpty} ${PaddingKeywordOrEmpty}`;

export interface StackProps {
  /**
   * The alignment of the stack component along the cross axis.
   * @default 'normal'
   */
  alignContent?: AlignContentKeyword;
  /**
   * The alignment of the stack component's children along the cross axis.
   * @default 'normal'
   */
  alignItems?: AlignItemsKeyword;
  /**
   * The block size of the stack component. On mobile surfaces, avoid using percentage-based sizes as they don't behave as expected when placed within a scrollable container.
   *
   * Learn more about [block-size on MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/block-size).
   * @default 'auto'
   */
  blockSize?: SizeUnitsOrAuto;
  /**
   * The spacing between elements in the inline axis. This overrides the column value of gap.
   * @default ''
   */
  columnGap?: SpacingKeywordOrEmpty;
  /**
   * The direction in which children are placed within the stack component using logical properties. Use `'block'` for vertical arrangement where children are placed along the block axis (typically top to bottom) without wrapping. Use `'inline'` for horizontal arrangement where children are placed along the inline axis (typically left to right) with automatic wrapping when space is insufficient.
   * @default 'block'
   */
  direction?: LayoutDirection;
  /**
   * The spacing between elements. A single value applies to both axes. A pair of values (eg large-100 large-500) can be used to set the inline and block axes respectively.
   */
  gap?: GapShorthand;
  /**
   * A unique identifier for the element.
   */
  id?: string;
  /**
   * The inline size of the stack component.
   *
   * Learn more about [inline-size on MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/inline-size).
   * @default 'auto'
   */
  inlineSize?: SizeUnitsOrAuto;
  /**
   * The alignment of the stack component along the main axis.
   *
   * Learn more about [justify-content on MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/justify-content).
   * @default 'normal'
   */
  justifyContent?: JustifyContentKeyword;
  /**
   * The maximum block size constraint for the stack component. On mobile surfaces, avoid using percentage-based sizes as they don't behave as expected when placed within a scrollable container.
   *
   * Learn more about [max-block-size on MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/max-block-size).
   * @default 'none'
   */
  maxBlockSize?: SizeUnitsOrNone;
  /**
   * The maximum inline size constraint for the stack component. On mobile surfaces, avoid using percentage-based sizes as they don't behave as expected when placed within a scrollable container.
   *
   * Learn more about [max-inline-size on MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/max-inline-size).
   * @default 'none'
   */
  maxInlineSize?: SizeUnitsOrNone;
  /**
   * The minimum block size constraint for the stack component. On mobile surfaces, avoid using percentage-based sizes as they don't behave as expected when placed within a scrollable container.
   *
   * Learn more about [min-block-size on MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/min-block-size).
   * @default '0'
   */
  minBlockSize?: SizeUnits;
  /**
   * The minimum inline size constraint for the stack component. On mobile surfaces, avoid using percentage-based sizes as they don't behave as expected when placed within a scrollable container.
   *
   * Learn more about [min-inline-size on MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/min-inline-size).
   * @default '0'
   */
  minInlineSize?: SizeUnits;
  /**
   * The padding applied to all edges of the container. Supports [1-to-4-value syntax](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Cascade/Shorthand_properties#edges_of_a_box) using flow-relative values in the order:
   *
   * - 4 values: `block-start inline-end block-end inline-start`
   * - 3 values: `block-start inline block-end`
   * - 2 values: `block inline`
   *
   * For example:
   *
   * - `large` means block-start, inline-end, block-end and inline-start paddings are `large`.
   * - `large none` means block-start and block-end paddings are `large`, inline-start and inline-end paddings are `none`.
   * - `large none large` means block-start padding is `large`, inline-end padding is `none`, block-end padding is `large` and inline-start padding is `none`.
   * - `large none large small` means block-start padding is `large`, inline-end padding is `none`, block-end padding is `large` and inline-start padding is `small`.
   *
   * An `auto` value inherits the default padding from the closest container that has removed its usual padding.
   * @default 'none'
   */
  padding?: PaddingShorthand;
  /**
   * The block-axis padding for the container. Overrides the block value of the `padding` property.
   * @default ''
   */
  paddingBlock?: StackPaddingAxisShorthand;
  /**
   * The block-end padding for the container. Overrides the block-end value of the `paddingBlock` property.
   * @default ''
   */
  paddingBlockEnd?: PaddingKeywordOrEmpty;
  /**
   * The block-start padding for the container. Overrides the block-start value of the `paddingBlock` property.
   * @default ''
   */
  paddingBlockStart?: PaddingKeywordOrEmpty;
  /**
   * The inline-axis padding for the container. Supports two-value syntax where `large none` sets inline-start to `large` and inline-end to `none`. Overrides the inline value of the `padding` property.
   * @default ''
   */
  paddingInline?: StackPaddingAxisShorthand;
  /**
   * The inline-end padding for the container.
   * This overrides the inline-end value of `paddingInline`.
   * @default ''
   */
  paddingInlineEnd?: PaddingKeywordOrEmpty;
  /**
   * The inline-start padding for the container. Overrides the inline-start value of the `paddingInline` property.
   * @default ''
   */
  paddingInlineStart?: PaddingKeywordOrEmpty;
  /**
   * The spacing between elements in the block axis. This overrides the row value of gap.
   * @default ''
   */
  rowGap?: SpacingKeywordOrEmpty;
}

/**
 * Defines a staff member in POS.
 */
export interface StaffMember {
  /**
   * The staff member ID.
   */
  id: number;
}

/**
 * Augment this interface through the public package entry to declare storage keys and values.
 */
export interface StorageEntries {
}

/**
 * A key-value pair returned from POS extension storage: the key, then the value stored for it.
 */
export type StorageEntry = [string, unknown];

/**
 * An error raised when a POS extension storage operation exceeds a supported record, size, or key limit.
 */
export interface StorageError extends Error {
  readonly name: 'StorageError';
  /**
   * The reason the storage operation failed.
   */
  code: StorageErrorCode;
}

/**
 * Identifies why a POS extension storage operation failed.
 */
export type StorageErrorCode = 'RecordsCount' | 'RecordSize' | 'KeyType' | 'KeySize';

/**
 * Only string keys are accepted by the storage runtime.
 */
export type StorageKey = Extract<keyof StorageSchema, string>;

/**
 * The public storage schema defaults to an unknown-valued map when StorageEntries is not augmented.
 */
export type StorageSchema = keyof StorageEntries extends never ? Record<string, unknown> : StorageEntries;

/**
 * The supported icon names available for use in the POS interface. The empty string is included for the component's documented default.
 */
export type SupportedIconNames = 'alert-circle' | 'apps' | 'arrow-down' | 'arrow-left' | 'arrow-right' | 'arrow-up' | 'backspace' | 'barcode' | 'battery-low' | 'bolt-filled' | 'bullet' | 'camera-flip' | 'caret-down' | 'caret-up' | 'cart' | 'cart-down' | 'cart-filled' | 'cart-send' | 'cart-up' | 'chart-line' | 'chart-vertical' | 'check' | 'check-circle-filled' | 'chevron-down' | 'chevron-left' | 'chevron-right' | 'chevron-up' | 'circle' | 'clipboard-checklist' | 'clock' | 'collection' | 'credit-card' | 'credit-card-reader' | 'delete' | 'delivery' | 'desktop' | 'disabled' | 'disabled-filled' | 'discount' | 'discount-add' | 'discount-automatic' | 'discount-code' | 'discount-remove' | 'drag-handle' | 'drawer' | 'duplicate' | 'edit' | 'email' | 'exchange' | 'external' | 'flag' | 'gift-card' | 'graduation-hat' | 'grid' | 'hide-filled' | 'home' | 'home-filled' | 'image' | 'images' | 'info' | 'inventory' | 'inventory-edit' | 'inventory-list' | 'inventory-transfer' | 'keyboard-hide' | 'keypad' | 'link' | 'list-bulleted' | 'list-bulleted-filled' | 'live' | 'live-critical' | 'live-none' | 'location' | 'lock' | 'maximize' | 'menu' | 'menu-filled' | 'menu-horizontal' | 'minimize' | 'minus' | 'mobile' | 'money' | 'money-split' | 'note' | 'order' | 'order-draft' | 'order-filled' | 'package' | 'package-cancel' | 'package-reassign' | 'payment' | 'person' | 'person-add' | 'person-filled' | 'phablet' | 'phone-out' | 'play-circle' | 'plus' | 'point-of-sale' | 'point-of-sale-register' | 'print' | 'product' | 'product-filled' | 'profile' | 'question-circle-filled' | 'receipt' | 'refresh' | 'return' | 'scan-qr-code' | 'search' | 'send' | 'settings' | 'shipping-label-cancel' | 'sort' | 'star-circle' | 'star-filled' | 'store' | 'tablet' | 'transaction-fee-add' | 'unlock' | 'variant' | 'view' | 'wallet' | 'x' | 'x-circle';

/**
 * Visibility modes for a switch label.
 */
export type SwitchLabelAccessibilityVisibility = 'visible' | 'exclusive';

export interface SwitchProps {
  /**
   * A label used for users using assistive technologies like screen readers. When set, any children or `label` supplied will not be announced.
   * This can also be used to display a control without a visual label, while still providing context to users using screen readers.
   */
  accessibilityLabel?: string;
  /**
   * Whether the control is active.
   */
  checked?: boolean;
  /**
   * Whether the control is active by default.
   *
   * @implementation `defaultChecked` reflects to the `checked` attribute.
   * @default false
   */
  defaultChecked?: boolean;
  /**
   * Additional text to provide context or guidance for the field.
   * This text is displayed along with the field and its label
   * to offer more information or instructions to the user.
   *
   * This will also be exposed to screen reader users.
   */
  details?: string;
  /**
   * Disables the control, disallowing any interaction.
   * @default false
   */
  disabled?: boolean;
  /**
   * Indicate an error to the user. The field will be given a specific stylistic treatment
   * to communicate problems that have to be resolved immediately.
   */
  error?: string;
  /**
   * Visual content to use as the control label.
   */
  label?: string;
  /**
   * Changes the visibility of the component's label.
   *
   * - `visible`: the label is visible to all users.
   * - `exclusive`: the label is visually hidden but remains in the accessibility tree.
   * @default 'visible'
   */
  labelAccessibilityVisibility?: SwitchLabelAccessibilityVisibility;
  /**
   * A callback that is run whenever the control is changed.
   */
  onChange?: (event: CallbackEvent<'s-switch'>) => void;
  /**
   * A callback that is run whenever the control is changed.
   */
  onInput?: (event: CallbackEvent<'s-switch'>) => void;
  /**
   * The value used in form data when the control is checked.
   */
  value?: string;
}

export interface TabListProps {
}

export interface TabPanelProps {
  /**
   * The id of the tab panel used for identification in the tabs component.
   * Must match the `controls` prop of the corresponding tab component.
   */
  id?: string;
}

export interface TabProps {
  /**
   * Corresponds to the `id` property of the tab panel component that will be displayed when selected
   */
  controls?: string;
  /**
   * Disables the control, disallowing any interaction.
   * @default false
   */
  disabled?: boolean;
}

export interface TabsProps {
  /**
   * The default value of the selected tab.
   *
   * This should match the `id` prop of one of the tab panel components.
   * If not provided, the first tab will be selected by default.
   *
   * Reflects to the `value` attribute
   */
  defaultValue?: string;
  /**
   * Disables all tabs and prevents user interaction.
   * @default false
   */
  disabled?: boolean;
  /**
   * Callback fired when the selected tab changes.
   */
  onChange?: (event: CallbackEvent<'s-tabs'>) => void;
  /**
   * The value of the selected tab.
   *
   * This should match the `id` prop of one of the tab panel components.
   * If not provided, the first tab will be selected by default.
   */
  value?: string;
}

/**
 * Represents a tax line applied to an item or transaction.
 */
export interface TaxLine {
  /**
   * Whether this tax is currently enabled.
   */
  enabled?: boolean;
  /**
   * The tax amount as a Money object.
   */
  price: Money;
  /**
   * The tax rate as a decimal number.
   */
  rate: number;
  /**
   * The range of tax rates if applicable.
   */
  rateRange?: TaxLineRateRange;
  /**
   * The title or name of the tax.
   */
  title: string;
  /**
   * The unique identifier for this tax line.
   */
  uuid?: string;
}

/**
 * The minimum and maximum applicable tax rates for a tax line.
 */
export interface TaxLineRateRange {
  /**
   * The highest tax rate in the range.
   */
  max: number;
  /**
   * The lowest tax rate in the range.
   */
  min: number;
}

export interface TextAreaProps {
  /**
   * Additional text to provide context or guidance for the field.
   * This text is displayed along with the field and its label
   * to offer more information or instructions to the user.
   *
   * This will also be exposed to screen reader users.
   */
  details?: string;
  /**
   * Disables the field, disallowing any interaction.
   * @default false
   */
  disabled?: boolean;
  /**
   * Indicate an error to the user. The field will be given a specific stylistic treatment
   * to communicate problems that have to be resolved immediately.
   */
  error?: string;
  /**
   * A unique identifier for the element.
   */
  id?: string;
  /**
   * Content to use as the field label.
   */
  label?: string;
  /**
   * Specifies the maximum number of characters allowed.
   */
  maxLength?: number;
  /**
   * Callback when the element loses focus.
   */
  onBlur?: (event: CallbackEvent<'s-text-area'>) => void;
  /**
   * Callback after editing completes (typically on blur).
   */
  onChange?: (event: CallbackEvent<'s-text-area'>) => void;
  /**
   * Callback when the element receives focus.
   */
  onFocus?: (event: CallbackEvent<'s-text-area'>) => void;
  /**
   * Callback when the user makes any changes in the field.
   */
  onInput?: (event: CallbackEvent<'s-text-area'>) => void;
  /**
   * A short hint that describes the expected value of the field.
   */
  placeholder?: string;
  /**
   * Whether the field needs a value. This requirement adds semantic value
   * to the field, but it will not cause an error to appear automatically.
   * If you want to present an error when this field is empty, you can do
   * so with the `error` property.
   * @default false
   */
  required?: boolean;
  /**
   * A number of visible text lines.
   * @default 4
   */
  rows?: number;
  /**
   * The current value for the field. If omitted, the field will be empty.
   */
  value?: string;
}

export interface TextFieldProps {
  /**
   * The additional content to be displayed in the field. Commonly used to display clickable text or action elements. Only button and clickable components with text content only are supported in this slot. Use the `slot="accessory"` attribute to place elements in this area.
   */
  accessory?: Slot;
  /**
   * Additional text to provide context or guidance for the field.
   * This text is displayed along with the field and its label
   * to offer more information or instructions to the user.
   *
   * This will also be exposed to screen reader users.
   */
  details?: string;
  /**
   * Disables the field, disallowing any interaction.
   * @default false
   */
  disabled?: boolean;
  /**
   * Indicate an error to the user. The field will be given a specific stylistic treatment
   * to communicate problems that have to be resolved immediately.
   */
  error?: string;
  /**
   * A unique identifier for the element.
   */
  id?: string;
  /**
   * Content to use as the field label.
   */
  label?: string;
  /**
   * Specifies the maximum number of characters allowed.
   */
  maxLength?: number;
  /**
   * A callback function that executes when the element loses focus.
   */
  onBlur?: (event: CallbackEvent<'s-text-field'>) => void;
  /**
   * A callback function that executes after editing completes, typically on blur.
   */
  onChange?: (event: CallbackEvent<'s-text-field'>) => void;
  /**
   * A callback function that executes when the element receives focus.
   */
  onFocus?: (event: CallbackEvent<'s-text-field'>) => void;
  /**
   * A callback function that executes when the user makes any changes in the field.
   */
  onInput?: (event: CallbackEvent<'s-text-field'>) => void;
  /**
   * A short hint that describes the expected value of the field.
   */
  placeholder?: string;
  /**
   * Whether the field needs a value. This requirement adds semantic value
   * to the field, but it will not cause an error to appear automatically.
   * If you want to present an error when this field is empty, you can do
   * so with the `error` property.
   * @default false
   */
  required?: boolean;
  /**
   * The current value for the field. If omitted, the field will be empty.
   */
  value?: string;
}

export interface TextProps {
  /**
   * The color intensity of the text. Controls how prominent or subtle the text appears within the interface.
   * @default 'base'
   */
  color?: ColorKeyword;
  /**
   * A unique identifier for the element.
   */
  id?: string;
  /**
   * Determines the visual appearance and semantic meaning of the text. Available options:
   *
   * - `'auto'` - Lets the system automatically choose the appropriate tone based on context. Use when you want the system to determine the most appropriate styling.
   * - `'neutral'` - Gray styling for general status information that doesn't require emphasis. Use for general status updates and standard information.
   * - `'info'` - Blue styling for informational content and neutral updates. Use for informational content that provides helpful context.
   * - `'success'` - Green styling for positive states, completed actions, and successful operations. Use for positive outcomes and successful processes.
   * - `'caution'` - Yellow styling for situations that need attention but aren't urgent. Use for potential issues that require awareness.
   * - `'warning'` - Orange styling for important notices that require merchant awareness. Use for situations that need attention but aren't critical.
   * - `'critical'` - Red styling for errors, failures, and urgent issues requiring immediate action. Use for urgent issues that need immediate merchant attention.
   * @default 'auto'
   */
  tone?: TextTone;
  /**
   * The semantic meaning and default styling of the text. Other presentation properties override the default styling provided by the type. Available options:
   *
   * - `'generic'` - The default text type for general content without specific semantic meaning or emphasis.
   * - `'strong'` - A text type that provides emphasis and importance, typically rendered with increased font weight or visual prominence.
   * - `'small'` - A text type for secondary or supplementary content, typically rendered with reduced size for captions, fine print, or less important information.
   * @default 'generic'
   */
  type?: TextVariant;
}

/**
 * Tone values available on the Text component.
 */
export type TextTone = 'auto' | 'neutral' | 'info' | 'success' | 'warning' | 'critical' | 'caution';

/**
 * The text semantic types available on the Text component.
 */
export type TextVariant = 'generic' | 'strong' | 'small';

export interface TileProps {
  /**
   * Controls whether the tile can be clicked or receive focus. When `true`, the tile appears dimmed and doesn't respond to user interactions or fire click events. Commonly used to prevent actions when conditions aren't met, such as insufficient cart contents or missing permissions. Defaults to `false`.
   * @default false
   */
  disabled?: boolean;
  /**
   * A title that describes the content of the tile.
   * @default ''
   */
  heading?: string;
  /**
   * A unique identifier for the element.
   */
  id?: string;
  /**
   * A numeric indicator rendered within the tile (for example, a count or a step number).
   *
   * - When provided, the indicator is displayed inside the tile.
   * - Intended for small integers. It may clamp, truncate, or abbreviate larger values.
   */
  itemCount?: number;
  /**
   * The callback function executed when the tile is activated by user interaction. Use this to launch modal workflows with `api.action.presentModal()`, update application state, or trigger other actions. The event parameter provides details about the interaction and the tile element that was clicked.
   */
  onClick?: (event: CallbackEvent<'s-tile'>) => void;
  /**
   * Supporting text displayed below the heading.
   * @default ''
   */
  subheading?: string;
  /**
   * Sets the tone of the tile, based on the intention of the information being conveyed.
   * @default 'auto'
   */
  tone?: TileTone;
}

/**
 * The tones supported by the Tile component.
 */
export type TileTone = 'auto' | 'neutral' | 'accent';

export interface TimeFieldProps {
  /**
   * Additional text to provide context or guidance for the field.
   * This text is displayed along with the field and its label
   * to offer more information or instructions to the user.
   *
   * This will also be exposed to screen reader users.
   */
  details?: string;
  /**
   * Disables the field, disallowing any interaction.
   * @default false
   */
  disabled?: boolean;
  /**
   * Indicate an error to the user. The field will be given a specific stylistic treatment
   * to communicate problems that have to be resolved immediately.
   */
  error?: string;
  /**
   * A unique identifier for the element.
   */
  id?: string;
  /**
   * Content to use as the field label.
   */
  label?: string;
  /**
   * Called when the element loses focus.
   */
  onBlur?: (event: CallbackEvent<'s-time-field'>) => void;
  /**
   * Called after editing completes, typically on blur.
   */
  onChange?: (event: CallbackEvent<'s-time-field'>) => void;
  /**
   * Called when the element receives focus.
   */
  onFocus?: (event: CallbackEvent<'s-time-field'>) => void;
  /**
   * Called when the user makes any changes in the field.
   */
  onInput?: (event: CallbackEvent<'s-time-field'>) => void;
  /**
   * Whether the field needs a value. This requirement adds semantic value
   * to the field, but it will not cause an error to appear automatically.
   * If you want to present an error when this field is empty, you can do
   * so with the `error` property.
   * @default false
   */
  required?: boolean;
  /**
   * Current selected value.
   *
   * The default, `''`, means no time is selected.
   *
   * The value must be a 24-hour time in `HH:mm:ss` format, with leading zeros.
   *
   * Examples: `"00:00:00"`, `"09:05:00"`, `"23:59:00"`, `"14:03:30"`.
   *
   * This follows the HTML time input value format, which is always 24-hour with
   * leading zeros regardless of UI presentation.
   *
   * See: https://developer.mozilla.org/docs/Web/HTML/Element/input/time
   */
  value?: string;
}

/**
 * Represents the properties for the TimePicker component.
 */
export interface TimePickerProps {
  /**
   * A unique identifier for the element.
   */
  id?: string;
  /**
   * Called when the time picker is dismissed or closed.
   */
  onBlur?: (event: CallbackEvent<'s-time-picker'>) => void;
  /**
   * Called when the user selects a time from the picker that is different from the current value.
   */
  onChange?: (event: CallbackEvent<'s-time-picker'>) => void;
  /**
   * Called when the time picker is revealed or opened.
   */
  onFocus?: (event: CallbackEvent<'s-time-picker'>) => void;
  /**
   * Called when the user selects a time from the picker.
   */
  onInput?: (event: CallbackEvent<'s-time-picker'>) => void;
  /**
   * Current selected value.
   *
   * The default, `''`, means no time is selected.
   *
   * The value must be a 24-hour time in `HH:mm:ss` format, with leading zeros.
   *
   * Examples: `"00:00:00"`, `"09:05:00"`, `"23:59:00"`, `"14:03:30"`.
   *
   * This follows the HTML time input value format, which is always 24-hour with
   * leading zeros regardless of UI presentation.
   *
   * See: https://developer.mozilla.org/docs/Web/HTML/Element/input/time
   *
   * If the provided value is invalid, '' is used as the value.
   * @default ''
   */
  value?: string;
}

/**
 * Tone options for semantic color treatment.
 */
export type ToneKeyword = 'auto' | 'neutral' | 'info' | 'success' | 'caution' | 'warning' | 'critical' | 'accent' | 'custom';

/**
 * Dispatched when a sale, return, or exchange transaction completes.
 *
 * Narrow on `transactionType` to access per-type fields.
 *
 * @example
 * ```ts
 * shopify.addEventListener('transactioncomplete', (event) => {
 *   if (event.transactionType === 'Sale') {
 *     console.log(event.lineItems, event.draftCheckoutUuid);
 *   }
 *   console.log(event.orderId, event.grandTotal);
 * });
 * ```
 */
export type TransactionCompleteEvent = SaleCompleteEvent | ReturnCompleteEvent | ExchangeCompleteEvent;

/**
 * Adds a validation to the workflow being intercepted.
 */
export interface ValidationAdd {
  /**
   * Stable identifier for this validation, namespaced per extension. Each
   * handle must be unique within one `operations` array, even across
   * different targets. A result that repeats a handle is rejected. To flag
   * several line items, include the line item `uuid` in each handle.
   */
  handle: string;
  /**
   * `ERROR` creates a finding labeled `Required` only when blocking is declared and allowed by the store. Otherwise, it creates a finding labeled `Recommended`. `WARNING` always creates a finding labeled `Recommended`.
   */
  level: ValidationLevel;
  /**
   * Locates the data the validation applies to; the host decides where it
   * renders. Omitted or unrecognized targets fall back to the event's root
   * scope (`$.cart` / `$.payment`). The validation still applies, rendered
   * less specifically.
   *
   * Line item uuids are only valid within the event that delivered them:
   * use `lineItems[n].uuid` from this event's cart snapshot, don't cache
   * uuids across events. Bundle components are not addressable; target
   * their parent line.
   */
  target?: ValidationTarget;
}

/**
 * The severity of a validation. `ERROR` can block the workflow when blocking
 * is declared and allowed by the store. `WARNING` never blocks.
 */
export type ValidationLevel = 'WARNING' | 'ERROR';

/**
 * Where a validation applies, as an enumerated token. Targets are matched
 * as exact strings, never evaluated as JSON paths.
 */
export type ValidationTarget = CartValidationTarget | PaymentValidationTarget;
