// Generated from the POS extension contracts. Do not edit.

import type {ReadonlySignalLike} from '../../../shared';
import type {AddLineItemOptions, Address, ApiVersion, AttributedStaffId, CameraMediaOptions, CameraMediaResponse, Cart, CartDiscountType, CartLineItem, CartUpdateInput, CartValidationTarget, CartValidationsEventData, ConnectivityState, CustomSale, Customer, ExtensionCapability, LineItemDiscountType, MetafieldChange, MetafieldChangeResult, PaginationParams, PaymentValidationTarget, PaymentValidationsEventData, PinPadOptions, PinValidationResult, PrintOptions, Printer, Product, ProductMultipleResourceResult, ProductPaginatedResult, ProductSearchParams, ProductVariant, ProductVariantMultipleResourceResult, ProductVariantPaginatedResult, ReceiptTransaction, ResolutionSaveHandler, ScannerSource, ScannerSubscriptionResult, Session, SetLineItemDiscountInput, SetLineItemPropertiesInput, SetLineItemSellingPlanInput, ShopifyEventMap, ShopifyInterceptMap, StaffMember, StorageKey, StorageSchema, ValidationAdd} from './types';
import type {ExtensionTarget} from './extension-targets';

export * from './types';

/**
 * The `ActionApi` object provides methods for presenting modal interfaces. Access these methods through `shopify.action` to launch full-screen modal experiences.
 */
export interface ActionApiContent {
  /**
   * Presents the corresponding action (modal) target on top of the current view as a full-screen modal. For example, calling this method from `pos.purchase.post.action.menu-item.render` presents `pos.purchase.post.action.render`. Use to launch detailed workflows, complex forms, or multi-step processes that require more screen space than simple components provide.
   */
  presentModal(): void;
}

/**
 * The `ActionApi` object provides methods for presenting modal interfaces. Access these methods through `shopify.action` to launch full-screen modal experiences.
 */
export interface ActionApi {
  /**
   * The `ActionApi` object provides methods for presenting modal interfaces. Access these methods through `shopify.action` to launch full-screen modal experiences.
   */
  action: ActionApiContent;
}

/**
 * The `CameraApi` object provides access to device camera functionality for capturing photos.
 * Access these properties through `shopify.camera`.
 */
export interface CameraApiContent {
  /**
   * Launch the device's camera to take a photo.
   * @param options the options for the camera media
   * @throws {Error} when camera permission is denied by the user
   * @throws {Error} when the user cancels the photo capture
   * @throws {Error} when the device has no available camera
   * @throws {Error} when the camera API is already in use
   */
  takePhoto(options?: CameraMediaOptions): Promise<CameraMediaResponse>;
}

/**
 * The `CameraApi` object provides access to device camera functionality for capturing photos.
 * Access these properties through `shopify.camera`.
 */
export interface CameraApi {
  /**
   * The `CameraApi` object provides access to device camera functionality for capturing photos.
   * Access these properties through `shopify.camera`.
   */
  camera: CameraApiContent;
}

/**
 * The `CartApi` object provides access to cart management functionality and real-time cart state monitoring. Access these properties through `shopify.cart` to interact with the current POS cart.
 */
export interface CartApiContent {
  /**
   * Add a new address to the customer associated with the cart. The customer must be present in the cart before adding addresses with enhanced address validation and formatting.
   * @param address the address object to add to the customer in cart
   */
  addAddress(address: Address): Promise<void>;
  /**
   * Apply a discount code to the cart. The system will validate the code and apply the appropriate discount if the code is valid and applicable to the current cart contents with improved error messaging.
   * @param code the code for the discount to add to the cart
   */
  addCartCodeDiscount(code: string): Promise<void>;
  /**
   * Add custom key-value properties to the cart for storing metadata, tracking information, or integration data. Properties are merged with existing cart properties with enhanced validation and conflict resolution.
   * @param properties the custom key to value object to attribute to the cart
   */
  addCartProperties(properties: Record<string, string>): Promise<void>;
  /**
   * Add a custom sale item to the cart with specified quantity, title, price, and taxable status. Returns the `UUID` of the created line item for future operations and property management.
   * @param customSale the custom sale object to add to the cart
   */
  addCustomSale(customSale: CustomSale): Promise<string>;
  /**
   * Add a product variant to the cart by its numeric `ID` with the specified quantity. Returns the `UUID` of the newly added line item, or an empty string if the user dismissed an oversell guard modal. Throws an error if POS fails to add the line item due to validation or system errors.
   *
   * Pass `options` to attach metafields or line-item properties in the same operation, instead of following up with a separate `shopify.applyMetafieldChange()` or `addLineItemProperties` call. Metafields follow the rules of `shopify.applyMetafieldChange()`. If a metafield is invalid, no line item is added, and the call throws.
   * @param variantId the product variant's numeric ID to add to the cart
   * @param quantity the number of this variant to add to the cart
   * @param options optional line-item properties to apply to the new line item in the same operation
   * @throws {Error} if POS fails to add the line item, or if a metafield is invalid
   */
  addLineItem(variantId: number, quantity: number, options?: AddLineItemOptions): Promise<string>;
  /**
   * Add custom properties to a specific line item using its `UUID`. Properties are merged with existing line item properties for metadata storage and tracking with enhanced validation.
   * @param uuid the uuid of the line item to which the properties should be stringd
   * @param properties the custom key to value object to attribute to the line item
   */
  addLineItemProperties(uuid: string, properties: Record<string, string>): Promise<void>;
  /**
   * Add a selling plan to a line item in the cart using the line item `UUID`, selling plan `ID`, and selling plan name. Optionally provide delivery interval and interval count for improved performance, otherwise POS will fetch them after syncing the cart.
   * @param input The selling-plan input to apply to the line item.
   */
  addLineItemSellingPlan(input: SetLineItemSellingPlanInput): Promise<void>;
  /**
   * Apply a cart-level discount with the specified type (`'Percentage'`, `'FixedAmount'`, or `'Code'`), title, and optional amount. For discount codes, omit the `amount` parameter. Enhanced validation ensures proper discount application.
   * @param type the type of discount applied (example: 'Percentage')
   * @param title the title attributed with the discount
   * @param amount the percentage or fixed monetary amount deducted with the discount. Pass in `undefined` if using discount codes.
   */
  applyCartDiscount(type: CartDiscountType, title: string, amount?: string): Promise<void>;
  /**
   * Add properties to multiple line items simultaneously using an array of inputs containing line item `UUIDs` and their respective properties for efficient bulk operations with enhanced validation and error reporting.
   * @param lineItemProperties the collection of custom line item properties to apply to their respective line items.
   */
  bulkAddLineItemProperties(lineItemProperties: SetLineItemPropertiesInput[]): Promise<void>;
  /**
   * Perform a bulk update of the entire cart state including note, discounts, customer, line items, and properties. Returns the updated cart object after the operation completes with enhanced validation and error handling.
   *
   * `bulkCartUpdate` doesn't set or remove [metafields](/docs/apps/build/custom-data/metafields). The cart keeps its metafields, and each line item whose `uuid` is in `cartState.lineItems` keeps its metafields. Line items left out of `cartState.lineItems` are removed with their metafields. To change metafields, use `shopify.applyMetafieldChange()`.
   * @param cartState the cart state to set
   */
  bulkCartUpdate(cartState: CartUpdateInput): Promise<Cart>;
  /**
   * Apply discounts to multiple line items simultaneously. Each input specifies the line item `UUID` and discount details for efficient bulk discount operations with enhanced validation and allocation tracking. `FixedAmount` discounts use per-unit amounts. For example, passing `'5.00'` on a line item with quantity 2 results in a $10.00 total discount.
   * @param lineItemDiscounts a map of discounts to add. They key is the uuid of the line item you want to add the discount to. The value is the discount input.
   */
  bulkSetLineItemDiscounts(lineItemDiscounts: SetLineItemDiscountInput[]): Promise<void>;
  /**
   * Remove all line items and reset the cart to an empty state. This action can't be undone and will clear all cart contents including line items, discounts, properties, and selling plans.
   */
  clearCart(): Promise<void>;
  /**
   * Provides read-only access to the current cart state and allows subscribing to cart changes. The `value` property provides the current cart state, and `subscribe` allows listening to changes with improved performance and memory management.
   */
  current: ReadonlySignalLike<Cart>;
  /**
   * Delete an existing address from the customer using the address `ID`. The customer must be present in the cart to perform this operation with improved error handling for invalid address `IDs`.
   * @param addressId the address ID to delete
   */
  deleteAddress(addressId: number): Promise<void>;
  /**
   * Remove all discounts from both the cart and individual line items. Set `disableAutomaticDiscounts` to `true` to prevent automatic discounts from being reapplied after removal with enhanced discount allocation handling.
   * @param disableAutomaticDiscounts Whether or not automatic discounts should be enabled after removing the discounts.
   */
  removeAllDiscounts(disableAutomaticDiscounts: boolean): Promise<void>;
  /**
   * Remove the current cart-level discount. This only affects cart-level discounts and does not impact line item discounts or automatic discount eligibility.
   */
  removeCartDiscount(): Promise<void>;
  /**
   * Remove specific cart properties by their keys. Only the specified property keys will be removed while other properties remain intact with improved error handling for non-existent keys.
   * @param keys the collection of keys to be removed from the cart properties
   */
  removeCartProperties(keys: string[]): Promise<void>;
  /**
   * Remove the currently associated customer from the cart, converting it back to a guest cart without customer-specific benefits or information while preserving cart contents.
   */
  removeCustomer(): Promise<void>;
  /**
   * Remove a specific line item from the cart using its `UUID`. The line item will be completely removed from the cart along with any associated discounts, properties, or selling plans.
   * @param uuid the uuid of the line item that should be removed
   */
  removeLineItem(uuid: string): Promise<void>;
  /**
   * Remove all discounts from a specific line item identified by its `UUID`. This will clear any custom discounts applied to the line item while preserving discount allocation history.
   * @param uuid the uuid of the line item whose discounts should be removed
   */
  removeLineItemDiscount(uuid: string): Promise<void>;
  /**
   * Remove specific properties from a line item by `UUID` and property keys. Only the specified keys will be removed while other properties remain intact with improved error handling.
   * @param uuid the uuid of the line item to which the properties should be removed
   * @param keys the collection of keys to be removed from the line item properties
   */
  removeLineItemProperties(uuid: string, keys: string[]): Promise<void>;
  /**
   * Remove the selling plan from a line item in the cart using the line item `UUID`. This will clear any subscription or recurring purchase configuration from the line item.
   * @param uuid the uuid of the line item whose selling plan should be removed
   */
  removeLineItemSellingPlan(uuid: string): Promise<void>;
  /**
   * Set the attributed staff member for all line items in the cart using the staff `ID`. Pass `undefined` to clear staff attribution from all line items with enhanced staff validation and tracking.
   * @param staffId the ID of the staff. Providing undefined will clear the attributed staff from all line items.
   */
  setAttributedStaff(staffId: AttributedStaffId): Promise<void>;
  /**
   * Set the attributed staff member for a specific line item using the staff `ID` and line item `UUID`. Pass `undefined` as `staffId` to clear attribution from the line item with improved validation and error handling.
   * @param staffId the ID of the staff. Providing undefined will clear the attributed staff on the line item.
   * @param lineItemUuid the UUID of the line item.
   */
  setAttributedStaffToLineItem(staffId: AttributedStaffId, lineItemUuid: string): Promise<void>;
  /**
   * Associate a customer with the current cart using the customer object containing the customer `ID`. This enables customer-specific pricing, discounts, and checkout features with enhanced customer data validation.
   * @param customer the customer object to add to the cart
   */
  setCustomer(customer: Customer): Promise<void>;
  /**
   * Apply a discount to a specific line item using its `UUID`. Specify the discount type (`'Percentage'` or `'FixedAmount'`), title, and amount value with improved discount allocation tracking. `FixedAmount` discounts use per-unit amounts. For example, passing `'5.00'` on a line item with quantity 2 results in a $10.00 total discount.
   * @param uuid the uuid of the line item that should receive a discount
   * @param type the type of discount applied (example: 'Percentage')
   * @param title the title attributed with the discount
   * @param amount the percentage or fixed monetary amount deducted with the discout
   */
  setLineItemDiscount(uuid: string, type: LineItemDiscountType, title: string, amount: string): Promise<void>;
  /**
   * Set a specific address as the default address for the customer using the address `ID`. The customer must be present in the cart to update the default address with enhanced validation.
   * @param addressId the address ID to set as the default address
   */
  updateDefaultAddress(addressId: number): Promise<void>;
  /**
   * Set the quantity of an existing line item identified by its `UUID`, preserving the line item's properties, discounts, and selling plans. This is equivalent to a merchant adjusting the quantity on the native cart line.
   *
   * If POS has split the line into multiple allocations that share the same `UUID` (for example, lines split across delivery methods), the target line is ambiguous and the call throws instead of guessing.
   *
   * Only available on API version `2026-10` and later.
   * @param uuid the UUID of the line item to update
   * @param quantity the new absolute quantity; must be an integer of 1 or greater. To remove a line item, use `removeLineItem` instead.
   * @throws {Error} if the line item is not found, the `UUID` matches multiple split-line allocations, the quantity is invalid, the cart is not editable because it is a return or exchange, or the POS app version does not support this method.
   */
  updateLineItemQuantity(uuid: string, quantity: number): Promise<void>;
}

/**
 * The `CartApi` object provides access to cart management functionality and real-time cart state monitoring. Access these properties through `shopify.cart` to interact with the current POS cart.
 */
export interface CartApi {
  /**
   * The `CartApi` object provides access to cart management functionality and real-time cart state monitoring. Access these properties through `shopify.cart` to interact with the current POS cart.
   */
  cart: CartApiContent;
}

/**
 * The `CashDrawerApi` object provides methods for controlling cash drawer hardware. Access these methods through `shopify.cashDrawer` to trigger cash drawer operations.
 */
export interface CashDrawerApiContent {
  /**
   * Opens the connected cash drawer device. The drawer will automatically open if a compatible cash drawer is connected to the POS device. Use for manual cash drawer operations, implementing custom payment workflows, or providing explicit cash drawer access in register management interfaces.
   */
  open(): Promise<void>;
}

/**
 * The `CashDrawerApi` object provides methods for controlling cash drawer hardware. Access these methods through `shopify.cashDrawer` to trigger cash drawer operations.
 */
export interface CashDrawerApi {
  /**
   * The `CashDrawerApi` object provides methods for controlling cash drawer hardware. Access these methods through `shopify.cashDrawer` to trigger cash drawer operations.
   */
  cashDrawer: CashDrawerApiContent;
}

/**
 * The `ConnectivityApi` object provides access to current connectivity information and change notifications. Access these properties through `shopify.connectivity` to monitor network status.
 */
export interface ConnectivityApiContent {
  /**
   * Provides read-only access to the current connectivity state and allows subscribing to connectivity changes. Use for implementing connectivity-aware functionality and reactive connectivity handling.
   */
  current: ReadonlySignalLike<ConnectivityState>;
}

/**
 * The `ConnectivityApi` object provides access to current connectivity information and change notifications. Access these properties through `shopify.connectivity` to monitor network status.
 */
export interface ConnectivityApi {
  /**
   * The `ConnectivityApi` object provides access to current connectivity information and change notifications. Access these properties through `shopify.connectivity` to monitor network status.
   */
  connectivity: ConnectivityApiContent;
}

/**
 * The `CustomerApi` object provides access to customer data in customer-specific extension contexts. Access this property through `shopify.customer` to retrieve information about the customer currently being viewed or interacted with in the POS interface.
 */
export interface CustomerApiContent {
  /**
   * The unique identifier for the customer. Use for customer lookups, applying customer-specific pricing, enabling personalized features, and integrating with external systems.
   */
  id: number;
}

/**
 * The `CustomerApi` object provides access to customer data in customer-specific extension contexts. Access this property through `shopify.customer` to retrieve information about the customer currently being viewed or interacted with in the POS interface.
 */
export interface CustomerApi {
  /**
   * The `CustomerApi` object provides access to customer data in customer-specific extension contexts. Access this property through `shopify.customer` to retrieve information about the customer currently being viewed or interacted with in the POS interface.
   */
  customer: CustomerApiContent;
}

/**
 * The `DeviceApi` object provides access to device information and capabilities. Access these properties and methods through `shopify.device` to retrieve device details and check device characteristics.
 */
export interface DeviceApiContent {
  /**
   * The Shopify-assigned fiscal register identifier for the device, such as Sweden's manufacturing number (tillverkningsnummer).
   */
  fiscalDeviceIdentifier?: string | undefined;
  /**
   * Retrieves the unique string identifier for the device. Returns a promise that resolves to the device ID. Use for device-specific data storage, analytics tracking, or implementing device-based permissions and configurations.
   * Note: While Shopify POS attempts to maintain a stable identifier, it is not guaranteed to be permanent and may change.
   * @deprecated Use `shopify.session.deviceId` instead. It is the numeric ID of this POS device in the shop, the number in its `PointOfSaleDevice` GID in the GraphQL Admin API. It is not the value that `getDeviceId()` returns. API version 2027-04 removes `getDeviceId()`.
   */
  getDeviceId(): Promise<string>;
  /**
   * Determines whether the device is a tablet form factor. Returns a promise that resolves to `true` for tablets, `false` for other device types. Use for implementing responsive design, optimizing touch targets, or providing device-appropriate user experiences.
   */
  isTablet(): Promise<boolean>;
  /**
   * The name of the device as configured by the merchant or system. Use for displaying device information in interfaces, logging, or support contexts where device identification is helpful.
   */
  name: string;
  /**
   * A short, unique identifier for the device, assigned by Shopify.
   */
  registerName: string;
}

/**
 * The `DeviceApi` object provides access to device information and capabilities. Access these properties and methods through `shopify.device` to retrieve device details and check device characteristics.
 */
export interface DeviceApi {
  /**
   * The `DeviceApi` object provides access to device information and capabilities. Access these properties and methods through `shopify.device` to retrieve device details and check device characteristics.
   */
  device: DeviceApiContent;
}

/**
 * The `DraftOrderApi` object provides access to draft order data in draft order-specific extension contexts. Access this property through `shopify.draftOrder` to retrieve information about the draft order currently being viewed or interacted with in the POS interface.
 */
export interface DraftOrderApiContent {
  /**
   * The unique identifier of the customer associated with the draft order. Returns `undefined` if no customer is associated. Use for customer-specific functionality and personalized experiences.
   */
  customerId?: number | undefined;
  /**
   * The unique identifier for the draft order. Use for draft order lookups, implementing order-specific functionality, and integrating with external systems.
   */
  id: number;
  /**
   * The name of the draft order as configured by the merchant. Use for draft order identification, displays, and customer-facing interfaces.
   */
  name: string;
}

/**
 * The `DraftOrderApi` object provides access to draft order data in draft order-specific extension contexts. Access this property through `shopify.draftOrder` to retrieve information about the draft order currently being viewed or interacted with in the POS interface.
 */
export interface DraftOrderApi {
  /**
   * The `DraftOrderApi` object provides access to draft order data in draft order-specific extension contexts. Access this property through `shopify.draftOrder` to retrieve information about the draft order currently being viewed or interacted with in the POS interface.
   */
  draftOrder: DraftOrderApiContent;
}

/**
 * The `ExtensionApi` object provides metadata about the currently running
 * extension, including the configured API version, the published app version it
 * was deployed in, and the active extension target. Access these properties
 * through `shopify.extension`.
 */
export interface ExtensionApiContent {
  /**
   * The API version that was set in the extension configuration file.
   *
   * @example '2026-01', '2026-04'
   */
  apiVersion: ApiVersion;
  /**
   * The capabilities that the merchant and Shopify currently grant this
   * extension. The value is the same on every target of the extension and can
   * change while the extension runs, so subscribe to it.
   *
   * It's informational. POS enforces blocking itself, so reading or ignoring
   * it changes nothing that POS does.
   *
   * - `[]`: the extension has no granted capabilities.
   * - `'block_checkout'`: the extension declares at least one intercept with
   *   `blocking = true`, and the merchant allowed the app to block checkout.
   *   It covers the checkout flow, not each event: an event that doesn't
   *   declare blocking still can't return a blocking `ERROR`. When the
   *   extension runs from a local development server, only its
   *   `cartvalidations` and `paymentvalidations` intercepts on the
   *   `pos.app.ready.data` target count, and your consent in the POS Dev
   *   Console takes the place of the merchant's.
   *
   * Return the same validation results whether or not `block_checkout` is
   * granted. Without it, POS shows the `ERROR` validations of blocking events
   * as non-blocking.
   */
  capabilities: ReadonlySignalLike<ExtensionCapability[]>;
  /**
   * The extension target that is currently running, as configured in the
   * extension's `shopify.extension.toml` file.
   *
   * @example 'pos.home.tile.render', 'pos.home.modal.render'
   */
  target: ExtensionTarget;
  /**
   * The name of the published app version that this extension was deployed in.
   * This is the same name shown on the Versions page of your dev dashboard, and
   * the name you choose when you run `shopify app deploy`.
   *
   * Use it to tell which build of your extension a merchant is running. POS
   * caches extension bundles and runs them offline, so a device can stay on an
   * older version for some time after you deploy a new one.
   *
   * This is an opaque name, not a version number. Compare it for equality; don't
   * sort it or read parts out of it.
   *
   * `undefined` when the extension runs from a local development server, because
   * a build that hasn't been deployed has no published version.
   *
   * @example 'restaurant-table-manager-2', 'casa-loyalty-493'
   */
  version?: string | undefined;
}

/**
 * The `ExtensionApi` object provides metadata about the currently running
 * extension, including the configured API version, the published app version it
 * was deployed in, and the active extension target. Access these properties
 * through `shopify.extension`.
 */
export interface ExtensionApi {
  /**
   * The `ExtensionApi` object provides metadata about the currently running
   * extension, including the configured API version, the published app version it
   * was deployed in, and the active extension target. Access these properties
   * through `shopify.extension`.
   */
  extension: ExtensionApiContent;
}

/**
 * Internationalization utilities for formatting and translating content according to the user's locale. Use these methods to display numbers, currency, dates, and translated strings that match the merchant's language and regional preferences.
 */
export interface I18nApiContent {
  /**
   * Returns a localized currency value formatted according to the user's locale and currency conventions. Use this to display prices, totals, or financial amounts in the appropriate format for the merchant's region. This function behaves like the standard `Intl.NumberFormat()` with a style of `currency` applied. Uses the current user's locale by default.
   * @param number The currency amount to format
   * @param options Additional Intl.NumberFormatOptions for customizing the currency format, such as the currency code, and `inExtensionLocale`: if true, use the extension's default locale instead of the user's locale
   */
  formatCurrency: { (number: number | bigint, options?: Intl.NumberFormatOptions & {inExtensionLocale?: boolean}): string; };
  /**
   * Returns a localized date value formatted according to the user's locale and date conventions. Use this to display dates and times in the appropriate format for the merchant's region, such as order dates, timestamps, or schedule information. This function behaves like the standard `Intl.DateTimeFormat()` and uses the current user's locale by default. Formatting options can be passed to customize the date display style.
   *
   * @see https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/DateTimeFormat
   * @see https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/DateTimeFormat#using_options
   * @param date The Date object to format
   * @param options Additional Intl.DateTimeFormatOptions for customizing the date format, and `inExtensionLocale`: if true, use the extension's default locale instead of the user's locale
   */
  formatDate: { (date: Date, options?: Intl.DateTimeFormatOptions & {inExtensionLocale?: boolean}): string; };
  /**
   * Returns a localized number formatted according to the user's locale. Use this to display numbers like quantities, percentages, or measurements in the appropriate format for the merchant's region. This function behaves like the standard `Intl.NumberFormat()` with a style of `decimal` applied. Uses the current user's locale by default.
   * @param number The number to format
   * @param options Additional Intl.NumberFormatOptions for customizing the number format, and `inExtensionLocale`: if true, use the extension's default locale instead of the user's locale
   */
  formatNumber: { (number: number | bigint, options?: Intl.NumberFormatOptions & {inExtensionLocale?: boolean}): string; };
  /**
   * Returns translated content in the user's locale, as supported by the extension. Use this to display localized strings from your extension's locale files. The special `options.count` property enables pluralization. Other option keys and values are treated as replacements for interpolation in your translation strings. Returns a single string when replacements are primitives, or an array when replacements contain UI components.
   * @param key The translation key from your locale file (for example, "banner.title")
   * @param options Optional replacement values for interpolation or the special `count` property for pluralization
   */
  translate: { <ReplacementType = string>(key: string, options?: Record<string, ReplacementType | string | number>): ReplacementType extends string | number ? string : (string | ReplacementType)[]; };
}

/**
 * Internationalization utilities for formatting and translating content according to the user's locale. Use these methods to display numbers, currency, dates, and translated strings that match the merchant's language and regional preferences.
 */
export interface I18nApi {
  /**
   * Internationalization utilities for formatting and translating content according to the user's locale. Use these methods to display numbers, currency, dates, and translated strings that match the merchant's language and regional preferences.
   */
  i18n: I18nApiContent;
}

/**
 * The `LocaleApi` object provides access to current locale information and change notifications. Access these properties through `shopify.locale` to retrieve and monitor locale data.
 */
export interface LocaleApiContent {
  /**
   * Provides read-only access to the current IETF-formatted locale and allows subscribing to locale changes. The `value` property provides the current locale, and `subscribe` allows listening to changes. Use for internationalization, locale-specific formatting, and reactive updates when merchants change language settings.
   */
  current: ReadonlySignalLike<string>;
}

/**
 * The `LocaleApi` object provides access to current locale information and change notifications. Access these properties through `shopify.locale` to retrieve and monitor locale data.
 */
export interface LocaleApi {
  /**
   * The `LocaleApi` object provides access to current locale information and change notifications. Access these properties through `shopify.locale` to retrieve and monitor locale data.
   */
  locale: LocaleApiContent;
}

/**
 * The `OrderApi` object provides access to order data in order-specific extension contexts. Access this property through `shopify.order` to retrieve information about the order currently being viewed or interacted with in the POS interface.
 */
export interface OrderApiContent {
  /**
   * The unique identifier of the customer associated with the order. Returns `undefined` if no customer is associated. Use for customer-specific functionality and personalized experiences.
   */
  customerId?: number | undefined;
  /**
   * The unique identifier for the order. Use for order lookups, implementing order-specific functionality, and integrating with external systems.
   */
  id: number;
  /**
   * The name of the order as configured by the merchant. Use for order identification, displays, and customer-facing interfaces.
   */
  name: string;
}

/**
 * The `OrderApi` object provides access to order data in order-specific extension contexts. Access this property through `shopify.order` to retrieve information about the order currently being viewed or interacted with in the POS interface.
 */
export interface OrderApi {
  /**
   * The `OrderApi` object provides access to order data in order-specific extension contexts. Access this property through `shopify.order` to retrieve information about the order currently being viewed or interacted with in the POS interface.
   */
  order: OrderApiContent;
}

/**
 * The `PinPadApi` object provides methods for displaying secure PIN entry interfaces. Access these methods through `shopify.pinPad` to show PIN pad modals and handle PIN validation.
 */
export interface PinPadApiContent {
  /**
   * Shows a PIN pad to the user in a modal dialog. The `onSubmit` function is called when the PIN is submitted and should validate the PIN, returning `'accept'` or `'reject'`.
   *
   * • **When accepted**: The modal dismisses and triggers the `onDismissed` callback—perform any post-validation navigation in this callback rather than in `onSubmit`.
   *
   * • **When rejected**: Displays the optional `errorMessage` and keeps the modal open.
   *
   * Use for implementing secure authentication workflows, access control, or PIN-based verification systems.
   * @param onSubmit Called when the user submits a PIN. The callback receives the PIN digits and should return a `PinValidationResult` synchronously or as a promise. Return `'accept'` to dismiss the modal or `'reject'` to keep it open and optionally display an error message.
   * @param options Optional configuration for the PIN pad, including its labels, PIN length, masking, and callbacks.
   */
  showPinPad(onSubmit: (event: number[]) => PinValidationResult | Promise<PinValidationResult>, options?: PinPadOptions): void;
}

/**
 * The `PinPadApi` object provides methods for displaying secure PIN entry interfaces. Access these methods through `shopify.pinPad` to show PIN pad modals and handle PIN validation.
 */
export interface PinPadApi {
  /**
   * The `PinPadApi` object provides methods for displaying secure PIN entry interfaces. Access these methods through `shopify.pinPad` to show PIN pad modals and handle PIN validation.
   */
  pinPad: PinPadApiContent;
}

/**
 * The `PrintApi` object provides methods for triggering document printing. Access these methods through `shopify.print` to initiate print operations with various document types.
 */
export interface PrintApiContent {
  /**
   * Triggers a print dialog for the specified document source. The `print()` method accepts either:
   *
   * • A relative path that will be appended to your app's [`application_url`](/docs/apps/build/cli-for-apps/app-configuration)
   *
   * • A full URL to your app's backend that will be used to return the document to print
   *
   * Returns a promise that resolves when content is ready and the native print dialog appears. Use for printing custom documents, receipts, labels, or reports.
   * @param src the source URL of the content to print.
   * @deprecated Use `shopify.printing` instead. The Printing API supersedes `shopify.print`, adding hardware printer discovery via `getPrinters()` and direct-to-printer printing via the `printer` option on `print()`.
   */
  print(src: string): Promise<void>;
}

/**
 * The `PrintApi` object provides methods for triggering document printing. Access these methods through `shopify.print` to initiate print operations with various document types.
 */
export interface PrintApi {
  /**
   * The `PrintApi` object provides methods for triggering document printing. Access these methods through `shopify.print` to initiate print operations with various document types.
   */
  print: PrintApiContent;
}

/**
 * The `PrintingApi` object provides methods for triggering document printing
 * and discovering available hardware printers. Access these methods through
 * `shopify.printing`.
 */
export interface PrintingApiContent {
  /**
   * Returns the list of hardware printers currently available to the
   * device. Each printer includes its connection status and a reference
   * that can be passed to `print()`.
   *
   * When no hardware printers are available, returns an empty array.
   * The system print dialog is not included in this list — it is the
   * default behavior when no `printer` option is provided to `print()`.
   *
   * @see {@link https://github.com/WICG/web-printing | WICG Web Printing}
   *   for the emerging web standard this aligns with.
   */
  getPrinters(): Promise<Printer[]>;
  /**
   * Triggers a print operation for the specified document source.
   *
   * When called without a `printer` option, opens the device's system
   * print dialog (e.g., AirPrint on iOS, Android print service). When
   * a `printer` reference is provided (from `getPrinters()`), sends
   * the content directly to that printer without showing a dialog.
   *
   * The `src` parameter accepts either:
   * - A relative path that will be appended to your app's [`application_url`](/docs/apps/build/cli-for-apps/app-configuration)
   * - A full URL to your app's backend
   *
   * The content at the URL is fetched with the extension's session token
   * for authentication. HTML, PDFs, and images are supported content types.
   * PDFs can only be printed via the system print dialog: selecting a
   * `printer` with a PDF `src` throws, because hardware (receipt) printers
   * render HTML and image content only.
   * @param src the source URL of the content to print.
   * @param options optional configuration for the print operation.
   * @throws {Error} when the content cannot be fetched from `src`.
   * @throws {Error} when the specified `printer` is not connected.
   * @throws {Error} when `src` is a PDF and a `printer` is selected, since
   *   receipt printers render HTML and image content only.
   */
  print(src: string, options?: PrintOptions): Promise<void>;
}

/**
 * The `PrintingApi` object provides methods for triggering document printing
 * and discovering available hardware printers. Access these methods through
 * `shopify.printing`.
 */
export interface PrintingApi {
  /**
   * The `PrintingApi` object provides methods for triggering document printing
   * and discovering available hardware printers. Access these methods through
   * `shopify.printing`.
   */
  printing: PrintingApiContent;
}

/**
 * The `ProductApi` object provides access to product and variant data in product-specific extension contexts. Access this property through `shopify.product` to retrieve information about the product or variant currently being viewed or interacted with in the POS interface.
 */
export interface ProductApiContent {
  /**
   * The unique identifier for the product. Use for product lookups, implementing product-specific functionality, and integrating with external systems.
   */
  id: number;
  /**
   * The unique identifier for the product variant. Use for variant-specific operations, cart additions, and inventory management.
   */
  variantId: number;
}

/**
 * The `ProductApi` object provides access to product and variant data in product-specific extension contexts. Access this property through `shopify.product` to retrieve information about the product or variant currently being viewed or interacted with in the POS interface.
 */
export interface ProductApi {
  /**
   * The `ProductApi` object provides access to product and variant data in product-specific extension contexts. Access this property through `shopify.product` to retrieve information about the product or variant currently being viewed or interacted with in the POS interface.
   */
  product: ProductApiContent;
}

/**
 * The `ProductSearchApi` object provides methods for searching and retrieving product information. Access these methods through `shopify.productSearch` to search products and fetch detailed product data.
 */
export interface ProductSearchApiContent {
  /**
   * Retrieves product variants for a specific product with pagination support. Use when a product has many variants and you need to load them incrementally for better performance. Ideal for products with extensive variant collections that would be too large to load at once.
   * @param productId The product ID. All variants' details associated with this product ID are returned.
   * @param paginationParams The parameters for pagination.
   */
  fetchPaginatedProductVariantsWithProductId(productId: number, paginationParams: PaginationParams): Promise<ProductVariantPaginatedResult>;
  /**
   * Retrieves detailed information for a single product variant by its ID. Returns `undefined` if the variant doesn't exist or isn't available. Use for displaying variant-specific details like pricing, inventory, or options when working with specific product configurations.
   * @param productVariantId The ID of the product variant to lookup.
   */
  fetchProductVariantWithId(productVariantId: number): Promise<ProductVariant | undefined>;
  /**
   * Retrieves detailed information for multiple product variants by their IDs. Limited to 50 variants maximum—additional IDs are automatically removed. Returns results with both found and not found variants clearly identified. Use for bulk variant lookups or building variant-specific collections.
   * @param productVariantIds Specifies the array of product variant IDs to lookup. This is limited to 50 product variants. All excess requested IDs will be removed from the array.
   */
  fetchProductVariantsWithIds(productVariantIds: number[]): Promise<ProductVariantMultipleResourceResult>;
  /**
   * Retrieves all product variants associated with a specific product ID. Returns all variants at once without pagination. Use for displaying complete variant options, building variant selectors, or analyzing all available configurations for a product.
   * @param productId The product ID. All variants' details associated with this product ID are returned.
   */
  fetchProductVariantsWithProductId(productId: number): Promise<ProductVariant[]>;
  /**
   * Retrieves detailed information for a single product by its ID. Returns `undefined` if the product doesn't exist or isn't available on the POS device. Use for displaying product details, validating product availability, or building product-specific workflows.
   * @param productId The ID of the product to lookup.
   */
  fetchProductWithId(productId: number): Promise<Product | undefined>;
  /**
   * Retrieves detailed information for multiple products by their IDs. Limited to 50 products maximum—additional IDs are automatically removed. Returns results with both found and not found products clearly identified. Use for bulk product lookups, building product collections, or validating product lists.
   * @param productIds Specifies the array of product IDs to lookup. This is limited to 50 products. All excess requested IDs will be removed from the array.
   */
  fetchProductsWithIds(productIds: number[]): Promise<ProductMultipleResourceResult>;
  /**
   * Searches for products on the POS device using text queries and sorting options. Returns paginated results with up to 50 products per page. When a query string is provided, results are sorted by relevance. Use for implementing custom search interfaces, product discovery features, or filtered product listings.
   * @param searchParams The parameters for the product search.
   */
  searchProducts(searchParams: ProductSearchParams): Promise<ProductPaginatedResult>;
}

/**
 * The `ProductSearchApi` object provides methods for searching and retrieving product information. Access these methods through `shopify.productSearch` to search products and fetch detailed product data.
 */
export interface ProductSearchApi {
  /**
   * The `ProductSearchApi` object provides methods for searching and retrieving product information. Access these methods through `shopify.productSearch` to search products and fetch detailed product data.
   */
  productSearch: ProductSearchApiContent;
}

/**
 * The `ResolutionApi` object gives a validation resolution target access to
 * the data of the intercepted event it was opened to resolve. Access it
 * through `shopify.resolution`.
 */
export interface ResolutionApiContent {
  /**
   * The data of the intercepted event this resolution target was opened for.
   * The `value` property provides the current data, and `subscribe` receives
   * Shopify POS revalidation updates.
   */
  event: ReadonlySignalLike<CartValidationsEventData | PaymentValidationsEventData>;
  /**
   * Registers a handler that runs when staff advance the resolution flow
   * (Save, Next, or Done). POS awaits the handler before it re-runs the
   * intercepted validation, so use it to commit any pending work, for example
   * cart updates or storage writes, and `await` those calls inside the handler.
   * A rejected promise does not stop the flow; POS still re-runs validation and
   * the interceptor result decides what happens next.
   *
   * Only the most recent handler is kept. Returns an async unsubscribe
   * function that unregisters this handler.
   * @param handler The handler to run before POS re-runs the intercepted validation. It may return a promise for pending work.
   */
  onSave(handler: ResolutionSaveHandler): Promise<() => Promise<void>>;
}

/**
 * The `ResolutionApi` object gives a validation resolution target access to
 * the data of the intercepted event it was opened to resolve. Access it
 * through `shopify.resolution`.
 */
export interface ResolutionApi {
  /**
   * The `ResolutionApi` object gives a validation resolution target access to
   * the data of the intercepted event it was opened to resolve. Access it
   * through `shopify.resolution`.
   */
  resolution: ResolutionApiContent;
}

/**
 * The `ScannerApi` object provides access to scanning functionality and scanner source information. Access these properties through `shopify.scanner` to monitor scan events and available scanner sources.
 */
export interface ScannerApiContent {
  /**
   * Hide the camera scanner.
   */
  hideCameraScanner(): void;
  /**
   * Access current scan data and subscribe to new scan events. Use to receive real-time scan results.
   */
  scannerData: {
    /**
     * Current available scanner sources with subscription support. The `value` property provides current sources, and `subscribe` listens for changes. Use to monitor which scanners are available.
     */
    current: ReadonlySignalLike<ScannerSubscriptionResult>;
  };
  /**
   * Show the camera scanner.
   */
  showCameraScanner(): void;
  /**
   * Access available scanner sources on the device. Use to check which scanners are available (camera, external, or embedded).
   */
  sources: {
    /**
     * Current available scanner sources with subscription support. The `value` property provides current sources, and `subscribe` listens for changes. Use to monitor which scanners are available.
     */
    current: ReadonlySignalLike<ScannerSource[]>;
  };
}

/**
 * The `ScannerApi` object provides access to scanning functionality and scanner source information. Access these properties through `shopify.scanner` to monitor scan events and available scanner sources.
 */
export interface ScannerApi {
  /**
   * The `ScannerApi` object provides access to scanning functionality and scanner source information. Access these properties through `shopify.scanner` to monitor scan events and available scanner sources.
   */
  scanner: ScannerApiContent;
}

/**
 * The `SessionApi` object provides access to current session information and authentication methods. Access these properties and methods through `shopify.session` to retrieve shop data and generate secure tokens. These methods enable secure API calls while maintaining user privacy and [app permissions](https://help.shopify.com/manual/your-account/users/roles/permissions/store-permissions#apps-and-channels-permissions).
 */
export interface SessionApiContent {
  /**
   * Provides information about the current POS session including shop details, user authentication, location data, currency settings, and POS version. Use `session.staffMember` to access the staff member currently pinned into POS and subscribe to staff member changes.
   */
  currentSession: Session;
  /**
   * The numeric ID of the device running this session.
   *
   * Use this to construct a [GID](https://shopify.dev/docs/api/pos-ui-extensions/latest/target-apis/platform-apis/device-api) to query device details via GraphQL Admin API.
   *
   * @example 123456
   * @see [Global IDs documentation](https://shopify.dev/docs/api/usage/gids) for more about GID format and structure
   */
  deviceId: number;
  /**
   * Generates a fresh session token for secure communication with your app's backend service. Returns `undefined` when the authenticated user lacks proper app permissions. The token is a Shopify OpenID Connect ID Token that should be used in `Authorization` headers for backend API calls. This is based on the authenticated user, not the pinned staff member.
   */
  getSessionToken(): Promise<string | undefined>;
  /**
   * Provides read-only access to the staff member currently pinned into POS and allows subscribing to staff member changes. The value is `undefined` when no staff member is pinned in.
   */
  staffMember: ReadonlySignalLike<StaffMember | undefined>;
}

/**
 * The `SessionApi` object provides access to current session information and authentication methods. Access these properties and methods through `shopify.session` to retrieve shop data and generate secure tokens. These methods enable secure API calls while maintaining user privacy and [app permissions](https://help.shopify.com/manual/your-account/users/roles/permissions/store-permissions#apps-and-channels-permissions).
 */
export interface SessionApi {
  /**
   * The `SessionApi` object provides access to current session information and authentication methods. Access these properties and methods through `shopify.session` to retrieve shop data and generate secure tokens. These methods enable secure API calls while maintaining user privacy and [app permissions](https://help.shopify.com/manual/your-account/users/roles/permissions/store-permissions#apps-and-channels-permissions).
   */
  session: SessionApiContent;
}

/**
 * The `StorageApi` object provides access to persistent local storage methods for your POS UI extension. Access these methods through `shopify.storage` to store, retrieve, and manage data that persists across sessions.
 */
export interface StorageApiContent {
  /**
   * Clears all data from storage, removing all key-value pairs.
   */
  clear(): Promise<void>;
  /**
   * Reactive access to storage values as Subscribables.
   *
   * Each key is exposed as a `ReadonlySignalLike<T | undefined>`, enabling cross-target
   * reactivity. One extension target can subscribe to a key and react when
   * another target updates it via `set()` or `delete()`.
   *
   * The `value` property provides synchronous, reactive access to the current stored
   * value. It is not preloaded: storage hydrates asynchronously, so `value` is
   * `undefined` until the key has been loaded.
   * The `subscribe()` method registers a callback that fires whenever the value
   * changes, including changes made by other extension targets within the same app.
   *
   * @example Cross-target reactivity
   * ```typescript
   * // In one extension target:
   * await shopify.storage.set('syncStatus', 'complete');
   *
   * // In another target:
   * const status = shopify.storage.current.syncStatus.value; // 'complete'
   * const unsubscribe = shopify.storage.current.syncStatus.subscribe((value) => {
   *   // Reacts when another target updates this key
   * });
   * ```
   */
  current: { readonly [Key in StorageKey]: ReadonlySignalLike<StorageSchema[Key] | undefined> };
  /**
   * Deletes a specific key from storage and returns `true` if the key existed, `false` if it didn't exist. Returns `false` for non-existent keys rather than throwing an error. Commonly used for cleaning up temporary workflow data, removing expired cache entries, or handling user preference changes.
   * @param key The key to delete.
   */
  delete: { <Key extends StorageKey>(key: Key): Promise<boolean>; };
  /**
   * Retrieves all stored key-value pairs as an array of tuples, preserving original data types. Returns all data at once which may impact memory usage with large datasets. Commonly used for debugging storage contents, implementing data export features, or performing bulk operations across stored data.
   */
  entries: { (): Promise<[StorageKey, StorageSchema[StorageKey]][]>; };
  /**
   * Retrieves the value associated with a key, returning `undefined` if the key doesn't exist. Always handle the `undefined` case by providing fallback values or conditional logic. Commonly used for loading user preferences, retrieving cached data, or accessing contextual information passed between extension targets.
   * @param key The key to get the value for.
   * @throws {StorageError} when the key isn't a string or exceeds its allotted size.
   */
  get: { <Key extends StorageKey>(key: Key): Promise<StorageSchema[Key] | undefined>; };
  /**
   * Stores a value under the specified key, overwriting any existing value. Values must be JSON-serializable and return `StorageError` when storage limits are exceeded. Commonly used for storing user preferences, caching API responses, or passing contextual data from tiles to modals.
   * @param key The key to set the value for.
   * @param value The value to set for the key.
   * @throws {StorageError} when:
   * - Maximum number of records is exceeded (`code: 'RecordsCount'`)
   * - Individual record size exceeds the limit (`code: 'RecordSize'`)
   * - Key is not a string (`code: 'KeyType'`)
   * - Key size exceeds the limit (`code: 'KeySize'`)
   * - Key holds data from an API version before 2027-01 (`code: 'ReadOnlyKey'`)
   * - The partition's total stored size would exceed the limit (`code: 'PartitionSize'`)
   */
  set: { <Key extends StorageKey>(key: Key, value: StorageSchema[Key]): Promise<void>; };
}

/**
 * The `StorageApi` object provides access to persistent local storage methods for your POS UI extension. Access these methods through `shopify.storage` to store, retrieve, and manage data that persists across sessions.
 */
export interface StorageApi {
  /**
   * The `StorageApi` object provides access to persistent local storage methods for your POS UI extension. Access these methods through `shopify.storage` to store, retrieve, and manage data that persists across sessions.
   */
  storage: StorageApiContent;
}

/**
 * The `ToastApi` object provides methods for displaying temporary notification messages. Access these methods through `shopify.toast` to show user feedback and status updates.
 */
export interface ToastApiContent {
  /**
   * Displays a toast notification with the specified text content. The message appears as a temporary overlay that automatically dismisses after the specified duration. Use for providing immediate user feedback, confirming actions, or communicating status updates without interrupting the user's workflow.
   * @param content The text content to display.
   */
  show(content: string): void;
}

/**
 * The `ToastApi` object provides methods for displaying temporary notification messages. Access these methods through `shopify.toast` to show user feedback and status updates.
 */
export interface ToastApi {
  /**
   * The `ToastApi` object provides methods for displaying temporary notification messages. Access these methods through `shopify.toast` to show user feedback and status updates.
   */
  toast: ToastApiContent;
}

export interface AddEventListenerApi {
  /**
   * Register a listener for a POS host event. Listeners are fire-and-forget:
   * their return values are ignored, and their errors are caught without
   * affecting the host or other listeners.
   */
  addEventListener: { <K extends keyof ShopifyEventMap>(type: K, listener: (event: ShopifyEventMap[K]) => void): void; };
}

export interface ApplyMetafieldChangeApi {
  /**
   * Creates, updates, or removes one metafield on one line item of the cart. Resolves with the result of the change. Only available on the targets where `shopify.cart` can change the cart, which are the targets of `shopify.cart.addLineItem()`, `pos.cart.validations.resolution.render` included. Targets with a read-only cart, such as `pos.app.ready.data` and `pos.payment.validations.resolution.render`, don't have it. Checkout UI extensions have a method with the same name and result types: [`applyMetafieldChange()` in checkout UI extensions](/docs/api/checkout-ui-extensions/latest/apis/metafields).
   *
   * - A change without a `namespace` uses the app-reserved namespace (`$app`) of the app that owns the extension. Other apps can't read values in an app-reserved namespace.
   * - An extension can also write shared namespaces, such as `custom`. It can't write the reserved namespace of another app.
   * - Line item changes (`updateCartLineMetafield`, `removeCartLineMetafield`) are available on line items being sold, including the new items of an exchange. They return an error for line items being returned.
   * - Cart changes (`updateCartMetafield`, `removeCartMetafield`) return an error in every cart. Set the value on a line item instead.
   * - A line item can have at most 25 metafields. A change that adds one more returns an error.
   * - A value can have at most 65,536 characters, whatever its type. A longer value returns an error.
   * - When an `ORDER_LINE_ITEM` metafield definition has the same namespace and key, the value must have the type of the definition and pass its validations. POS checks values on the device when it can, also while offline, and returns an error for a value that fails. Shopify checks every value when it creates the order.
   * - On a sale, Shopify copies a value to the order line item only when, at the time the order is created, an `ORDER_LINE_ITEM` metafield definition with the same namespace and key has the [cart to order copyable](/docs/apps/build/metafields/use-metafield-capabilities#cart-to-order-copyable) capability enabled. Otherwise, the value isn't copied. For values in the app-reserved namespace, declare that definition in the app's [configuration](/docs/apps/build/metafields/definitions). For a shared namespace, such as `custom`, the merchant creates the definition.
   * - On an exchange, a value of a new line item needs no cart to order copyable definition. Shopify copies it to the order line item that the exchange creates, unless Shopify refuses it. POS returns an error for a value whose type needs a metafield definition, such as `metaobject_reference`, on a new line item of an exchange.
   * - Sending values to Shopify is best effort, and the extension isn't notified when a value is lost. If Shopify refuses a value during checkout or offline order creation, POS might drop that value (or all line item metafields on an offline order) to complete the sale, or payment might fail. If Shopify refuses a value of an exchange, POS creates the exchange without the metafields of its new line items.
   * - POS shows each line item metafield under its line item in the cart, as `key: value`, in every namespace, the app-reserved namespace included. It doesn't show a metafield whose key starts with `_` or whose value is empty. These are the rules that POS already uses for line item properties.
   * - Use a key that starts with `_` for a value that staff don't need to see, such as an internal ID. This hides the value from staff in the cart, not from other apps: in a shared namespace, such as `custom`, other apps' extensions can still read it. POS still sends the value with the sale, and the rules above decide whether it's copied to the order.
   *
   * This method doesn't reject. A change that can't be applied resolves with an `error` result, and the cart is left unchanged.
   *
   * Creates, updates, or removes several metafields on the line items of the cart in one cart update. Resolves with one result per change, in the same order as `changes`. Available on the same targets as a single change.
   *
   * - A call accepts at most 25 changes. A longer list applies no change and resolves with an `error` result for every change.
   * - Each result is what `applyMetafieldChange()` would return for that change on its own. A cart change, or a list item that isn't a metafield change, resolves with an `error` result, and the other changes are still applied.
   * - Changes are applied in order. A change that fails is skipped, and the changes after it are still applied. When two changes target the same metafield (same line item, namespace, and key), the later successful change wins.
   * - All successful changes are applied in one cart update, so `cart.current` subscribers are notified once.
   *
   * The rules for each change are the same as for a single change. This method doesn't reject.
   */
  applyMetafieldChange: { (change: MetafieldChange): Promise<MetafieldChangeResult>; (changes: MetafieldChange[]): Promise<MetafieldChangeResult[]>; };
}

export interface CartLineItemApi {
  /**
   * The selected line item in the merchant's current cart. Provides complete line item data including product information, pricing, discounts, properties, and metadata. Use for displaying item details and implementing item-specific functionality.
   */
  cartLineItem: CartLineItem;
}

export interface ExtensionPointApi {
  /**
   * The target currently running in the extension.
   */
  extensionPoint: ExtensionTarget;
}

export interface InterceptApi {
  /**
   * Register an interceptor for a POS host workflow that can be blocked.
   * Returns a function that unregisters the interceptor.
   */
  intercept: { (type: 'cartvalidations', interceptor: (event: ShopifyInterceptMap['cartvalidations']) => { operations: { validationAdd?: ValidationAdd & { target?: CartValidationTarget } }[] }): () => void; (type: 'paymentvalidations', interceptor: (event: ShopifyInterceptMap['paymentvalidations']) => { operations: { validationAdd?: ValidationAdd & { target?: PaymentValidationTarget } }[] }): () => void; };
}

export interface RemoveEventListenerApi {
  /**
   * Remove a listener previously registered with `addEventListener`. The
   * `listener` reference must match the one used to register.
   */
  removeEventListener: { <K extends keyof ShopifyEventMap>(type: K, listener: (event: ShopifyEventMap[K]) => void): void; };
}

export interface SetSignalsApi {
  /**
   * Makes the host's signals signals of the extension's own Preact `Signal` class during bootstrap, as `@shopify/ui-extensions/preact` does when its module loads. The first call that succeeds before the extension target starts changes each host signal in place: the signal keeps its identity and its value, and Preact renders it and tracks it. Signals that the host makes later are of that class too. The signals stay read-only. A call after that, or once the extension target has started, does nothing. This extension-visible entry point ships without appearing in public documentation.
   */
  setSignals: (implementation: unknown) => void;
}

export interface TransactionApi {
  /**
   * The transaction data, which can be one of the following types:
   * - `SaleCompleteEvent`: Defines the data structure for completed sale transactions.
   * - `ReturnCompleteEvent`: Defines the data structure for completed return transactions.
   * - `ExchangeCompleteEvent`: Defines the data structure for completed exchange transactions.
   * - `ReprintReceiptData`: Defines the data structure for receipt reprint requests.
   */
  transaction: ReceiptTransaction;
}

/**
 * The API every render target has.
 */
export type StandardApi = ExtensionPointApi &
  SetSignalsApi &
  CameraApi &
  ConnectivityApi &
  DeviceApi &
  ExtensionApi &
  I18nApi &
  LocaleApi &
  PinPadApi &
  PrintApi &
  PrintingApi &
  ProductSearchApi &
  SessionApi &
  StorageApi &
  ToastApi;

/**
 * The API every full-screen target has.
 */
export type ActionTargetApi = StandardApi &
  ScannerApi;

/**
 * API surface for non-rendering data extension targets.
 */
export type DataTargetApi = AddEventListenerApi &
  ExtensionPointApi &
  InterceptApi &
  RemoveEventListenerApi &
  SetSignalsApi &
  {cart: Pick<CartApiContent, 'current'>} &
  ConnectivityApi &
  DeviceApi &
  ExtensionApi &
  I18nApi &
  LocaleApi &
  ProductSearchApi &
  SessionApi &
  StorageApi;
