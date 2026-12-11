// The event and workflow names as values, which an extension can import. Their
// payload types are generated from the POS extension contracts (`./generated`).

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
