import type {CartLine} from '../api/standard/standard';

import {ExtensionHasNoTargetError} from './errors';
import {useApi} from './api';
import {isCheckoutBlock} from './is-checkout-block';
import {useSubscription} from './subscription';

/**
 * Returns the cart line the extension is attached to. This hook is available on the following
 * extension targets:
 * - `purchase.cart-line-item.line-components.render`
 * - `purchase.checkout.cart-line-item.render-after`
 * - `purchase.thank-you.cart-line-item.render-after`
 *
 * From API version `2027-01`, checkout blocks placed in the checkout cart line item slot can also use this hook.
 * @publicDocs
 */
export function useCartLineTarget(): CartLine {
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
    throw new ExtensionHasNoTargetError(
      'useCartLineTarget',
      api.extension.target,
    );
  }

  return useSubscription(api.target);
}
