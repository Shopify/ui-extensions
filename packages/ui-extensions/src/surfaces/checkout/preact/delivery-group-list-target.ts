import type {DeliveryGroupList} from '../api/shipping/shipping-option-list';

import {useApi} from './api';
import {ExtensionHasNoTargetError} from './errors';
import {isCheckoutBlock} from './is-checkout-block';
import {useSubscription} from './subscription';

/**
 * Returns the delivery group list the extension is attached to. This hook can only be used by extensions in the following
 * extension targets:
 * - purchase.checkout.shipping-option-list.render-before
 * - purchase.checkout.shipping-option-list.render-after
 * - purchase.checkout.block.render in either shipping option list slot, from API version 2027-01
 * @publicDocs
 */
export function useDeliveryGroupListTarget(): DeliveryGroupList | undefined {
  const api = useApi<
    | 'purchase.checkout.block.render'
    | 'purchase.checkout.shipping-option-list.render-before'
    | 'purchase.checkout.shipping-option-list.render-after'
  >();
  if (isCheckoutBlock(api) && !api.deliverySelectionGroups) {
    throw new ExtensionHasNoTargetError(
      'useDeliveryGroupListTarget',
      api.extension.target,
    );
  }

  return useSubscription(api.target);
}
