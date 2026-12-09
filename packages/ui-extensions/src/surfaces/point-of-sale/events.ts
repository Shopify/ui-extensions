import type {TransactionCompleteEvent} from './events/transaction-complete-event';
import type {
  CashTrackingSessionStartEvent,
  CashTrackingSessionCompleteEvent,
} from './events/cash-tracking-session-events';
import type {ScanEvent} from './events/scan-event';
import type {Cart} from './types/cart';
import type {MoneyV2} from './types/money';

/**
 * Canonical event-name constants for POS host events. Prefer these over string
 * literals when calling `shopify.addEventListener` / `removeEventListener`.
 *
 * @publicDocs
 */
export const POS_EVENT_NAMES = {
  TRANSACTION_COMPLETE: 'transactioncomplete',
  CASH_TRACKING_SESSION_START: 'cashtrackingsessionstart',
  CASH_TRACKING_SESSION_COMPLETE: 'cashtrackingsessioncomplete',
  SCAN: 'scan',
} as const;

/**
 * Canonical workflow-name constants for POS host interceptions. Prefer these
 * over string literals when calling `shopify.intercept`.
 *
 * @private
 */
export const POS_INTERCEPT_NAMES = {
  CART_VALIDATIONS: 'cartvalidations',
  PAYMENT_VALIDATIONS: 'paymentvalidations',
} as const;

/**
 * Maps Shopify POS event names to their corresponding payload types.
 *
 * Used as the generic type parameter for `shopify.addEventListener` and
 * `shopify.removeEventListener`.
 *
 * @publicDocs
 */
export interface ShopifyEventMap {
  /**
   * Dispatched when a sale, return, or exchange transaction completes.
   * Narrow on `transactionType` to access per-type fields.
   */
  [POS_EVENT_NAMES.TRANSACTION_COMPLETE]: TransactionCompleteEvent;
  /** Dispatched when a cash tracking session opens. */
  [POS_EVENT_NAMES.CASH_TRACKING_SESSION_START]: CashTrackingSessionStartEvent;
  /** Dispatched when a cash tracking session closes after reconciliation. */
  [POS_EVENT_NAMES.CASH_TRACKING_SESSION_COMPLETE]: CashTrackingSessionCompleteEvent;
  /**
   * Dispatched once for each successful scan captured by a camera, external,
   * or embedded scanner, after POS has finished handling the scan itself.
   * Every event carries decoded `data` and its `source`.
   */
  [POS_EVENT_NAMES.SCAN]: ScanEvent;
}

/**
 * Maps POS interceptable workflow names to their corresponding `Event` types.
 *
 * Used as the generic type parameter for `shopify.intercept`.
 *
 * @publicDocs
 */
export interface ShopifyInterceptMap {
  [POS_INTERCEPT_NAMES.CART_VALIDATIONS]: CartValidationsEvent;
  [POS_INTERCEPT_NAMES.PAYMENT_VALIDATIONS]: PaymentValidationsEvent;
}

/**
 * The data carried by a `cartvalidations` event.
 *
 * @publicDocs
 */
export interface CartValidationsEventData {
  /** A snapshot of the POS cart taken when the event was produced. */
  readonly cart: Cart;
}

/**
 * The event a `cartvalidations` interceptor receives. Carries a snapshot of
 * the POS cart taken when the event was produced.
 *
 * @publicDocs
 */
export interface CartValidationsEvent extends CartValidationsEventData {
  /** The event name, always `'cartvalidations'`. */
  readonly type: typeof POS_INTERCEPT_NAMES.CART_VALIDATIONS;
}

/**
 * The kind of payment method being attempted.
 *
 * @publicDocs
 */
export type InterceptedPaymentMethodType =
  | 'cash'
  | VaultedCardPaymentMethodType;

/**
 * A payment attempt using a customer's saved card. Only sent to apps Shopify has
 * individually approved; merchant consent doesn't grant it, and POS enforces it.
 *
 * @private
 */
export type VaultedCardPaymentMethodType = 'vaultedCard';

/**
 * Identifies the payment method being attempted.
 *
 * `type` alone identifies singleton methods (for example `cash`). `identifier`
 * disambiguates method types a shop can have several of (for example custom
 * payment methods) as they become interceptable.
 *
 * @publicDocs
 */
export interface InterceptedPaymentMethod {
  readonly type: InterceptedPaymentMethodType;

  /** Present when `type` alone is ambiguous. Matching is exact on the pair. */
  readonly identifier?: string;
}

/**
 * The event a `paymentvalidations` interceptor receives. Carries the tender
 * attempt's payment method and amount and, on a sale, a snapshot of the cart;
 * split payments produce one event per tender, each with its own amount.
 *
 * @publicDocs
 */
export interface PaymentValidationsEvent extends PaymentValidationsEventData {
  /** The event name, always `'paymentvalidations'`. */
  readonly type: typeof POS_INTERCEPT_NAMES.PAYMENT_VALIDATIONS;
}

/**
 * The data carried by a `paymentvalidations` event.
 *
 * @publicDocs
 */
export interface PaymentValidationsEventData {
  /** The payment method staff selected. */
  readonly paymentMethod: InterceptedPaymentMethod;

  /** The amount of this tender, in presentment currency. */
  readonly amount: MoneyV2;

  /**
   * A snapshot of the POS cart taken when this tender attempt's event was
   * produced. A split payment sends a snapshot with each tender.
   *
   * Only a sale can include it. It's `undefined` for returns, exchanges, and
   * payments toward an existing order's balance, on POS versions that don't
   * send it, and when POS can't read the cart. Check `cartType` before you
   * rely on its contents.
   *
   * Only available on API version `2027-01` and later.
   */
  readonly cart?: Cart;
}

/**
 * Targets the whole cart rather than a specific line item.
 *
 * @publicDocs
 */
export type CartTarget = '$.cart';

/**
 * Targets one cart line item by its `uuid` from this event's `cart` snapshot,
 * for example `$.cart.lineItems['adfd6b06-4a24-4f5f-9f4b-ea21f4432dd4']`.
 *
 * @publicDocs
 */
export type CartLineItemTarget = `$.cart.lineItems['${string}']`;

/**
 * A target that a `cartvalidations` interceptor can use: the whole cart or
 * one cart line item.
 *
 * @publicDocs
 */
export type CartValidationTarget = CartTarget | CartLineItemTarget;

/**
 * Targets the payment attempt being intercepted.
 *
 * @publicDocs
 */
export type PaymentTarget = '$.payment';

/**
 * A target that a `paymentvalidations` interceptor can use. The only
 * supported target is the payment attempt.
 *
 * @publicDocs
 */
export type PaymentValidationTarget = PaymentTarget;

/**
 * Where a validation applies, as an enumerated token. Targets are matched
 * as exact strings, never evaluated as JSON paths.
 *
 * @publicDocs
 */
export type ValidationTarget = CartValidationTarget | PaymentValidationTarget;

/**
 * Maps POS interceptable workflow names to their valid validation targets.
 *
 * @publicDocs
 */
interface ValidationTargetMap {
  /** The targets that a `cartvalidations` interceptor can return. */
  [POS_INTERCEPT_NAMES.CART_VALIDATIONS]: CartValidationTarget;
  /** The targets that a `paymentvalidations` interceptor can return. */
  [POS_INTERCEPT_NAMES.PAYMENT_VALIDATIONS]: PaymentValidationTarget;
}

/**
 * The interceptor callback for a POS interceptable workflow, keyed by the
 * workflow name so the event and its valid validation targets stay paired.
 *
 * @publicDocs
 */
export type ShopifyInterceptor<K extends keyof ShopifyInterceptMap> = (
  event: ShopifyInterceptMap[K],
) => InterceptResult<ValidationTargetMap[K]>;

/**
 * The result an interceptor returns. An empty `operations` list adds no
 * findings from this interceptor and doesn't remove or override findings from
 * other interceptors.
 *
 * @publicDocs
 */
export interface InterceptResult<
  TTarget extends ValidationTarget = ValidationTarget,
> {
  /** The operations to apply. Each operation can add one validation finding. */
  operations: Operation<TTarget>[];
}

/**
 * A single host operation produced by an interceptor.
 *
 * @publicDocs
 */
export interface Operation<
  TTarget extends ValidationTarget = ValidationTarget,
> {
  validationAdd?: ValidationAdd<TTarget>;
}

/**
 * The severity of a validation. `ERROR` can block the workflow when blocking
 * is declared and allowed by the store. `WARNING` never blocks.
 *
 * @publicDocs
 */
export type ValidationLevel = 'WARNING' | 'ERROR';

/**
 * Adds a validation to the workflow being intercepted.
 *
 * @publicDocs
 */
export interface ValidationAdd<
  TTarget extends ValidationTarget = ValidationTarget,
> {
  /** `ERROR` creates a finding labeled `Required` only when blocking is declared and allowed by the store. Otherwise, it creates a finding labeled `Recommended`. `WARNING` always creates a finding labeled `Recommended`. */
  level: ValidationLevel;

  /**
   * Stable identifier for this validation, namespaced per extension. Each
   * handle must be unique within one `operations` array, even across
   * different targets. A result that repeats a handle is rejected. To flag
   * several line items, include the line item `uuid` in each handle.
   */
  handle: string;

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
  target?: TTarget;
}

export type {
  TransactionCompleteEvent,
  CashTrackingSessionStartEvent,
  CashTrackingSessionCompleteEvent,
  ScanEvent,
};
