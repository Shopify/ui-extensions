import type {ExtensionTarget} from '../extension-targets';
import type {CartLine} from '../api/standard/standard';

import {useApi} from './api';
import {isCheckoutBlock} from './is-checkout-block';
import {useSubscription} from './subscription';

class ExtensionHasNoTargetError extends Error {
  name = 'ExtensionHasNoTargetError';

  constructor(target: ExtensionTarget) {
    super(
      `Cannot call 'useTarget()' on target '${target}'. Property 'target' is not found on api.`,
    );
  }
}

/**
 * Returns the cart line the extension is attached to. This hook is available on the
 * `purchase.cart-line-item.line-components.render`, `purchase.checkout.cart-line-item.render-after`, and
 * `purchase.thank-you.cart-line-item.render-after`
 * extension targets. From API version `2027-01`, checkout blocks placed in the checkout cart line item slot can also use it.
 * Until version `2023-04`, this hook returned a `PresentmentCartLine` object.
 *
 * > Caution: Deprecated as of version `2023-10`, use `useCartLineTarget()` instead.
 *
 * @deprecated Deprecated as of version `2023-10`, use `useCartLineTarget()` instead.
 * @publicDocs
 */
export function useTarget(): CartLine {
  const api = useApi<
    | 'purchase.checkout.block.render'
    | 'purchase.cart-line-item.line-components.render'
    | 'purchase.checkout.cart-line-item.render-after'
    | 'purchase.thank-you.cart-line-item.render-after'
  >();
  if (
    !api.target ||
    (isCheckoutBlock(api) &&
      ('isTargetSelected' in api || 'deliverySelectionGroups' in api))
  ) {
    throw new ExtensionHasNoTargetError(api.extension.target);
  }

  return useSubscription(api.target);
}
