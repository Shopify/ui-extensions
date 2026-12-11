import {useMemo} from 'preact/hooks';

import type {PickupLocationOption} from '../api/standard/standard';

import {ExtensionHasNoTargetError} from './errors';
import {useApi} from './api';
import {isCheckoutBlock} from './is-checkout-block';
import {useSubscription} from './subscription';

/**
 * Returns the pickup location option the extension is attached to. This hook is available on the following
 * extension target:
 * - `purchase.checkout.pickup-location-option-item.render-after`
 *
 * From API version `2027-01`, checkout blocks placed in the pickup location option item slot can also use this hook.
 * @publicDocs
 */
export function usePickupLocationOptionTarget(): {
  pickupLocationOptionTarget: PickupLocationOption;
  isTargetSelected: boolean;
} {
  const api = useApi<
    | 'purchase.checkout.block.render'
    | 'purchase.checkout.pickup-location-option-item.render-after'
  >();
  if (
    !api.target ||
    api.isTargetSelected === undefined ||
    (isCheckoutBlock(api) && 'renderMode' in api)
  ) {
    throw new ExtensionHasNoTargetError(
      'usePickupLocationOptionTarget',
      api.extension.target,
    );
  }

  const pickupLocationOptionTarget = useSubscription(api.target);
  const isTargetSelected = useSubscription(api.isTargetSelected);

  const pickupLocationOption = useMemo(() => {
    return {
      pickupLocationOptionTarget,
      isTargetSelected,
    };
  }, [pickupLocationOptionTarget, isTargetSelected]);

  return pickupLocationOption;
}
