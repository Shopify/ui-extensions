import {useMemo} from 'preact/hooks';

import type {ShippingOption} from '../api/standard/standard';
import type {ShippingOptionItemRenderMode} from '../api/shipping/shipping-option-item';

import {useApi} from './api';
import {ExtensionHasNoTargetError} from './errors';
import {isCheckoutBlock} from './is-checkout-block';
import {useSubscription} from './subscription';

/**
 * Returns the shipping option the extension is attached to. This hook is available on the following
 * extension targets:
 * - `purchase.checkout.shipping-option-item.render-after`
 * - `purchase.checkout.shipping-option-item.details.render`
 *
 * From API version `2027-01`, checkout blocks placed in either shipping option item slot can also use this hook.
 * @publicDocs
 */
export function useShippingOptionTarget(): {
  shippingOptionTarget: ShippingOption;
  isTargetSelected: boolean;
  /**
   * @deprecated Do not rely on render context. This target can render inside an overlay, so use inline UI instead of opening overlays such as modals.
   */
  renderMode: ShippingOptionItemRenderMode;
} {
  const api = useApi<
    | 'purchase.checkout.block.render'
    | 'purchase.checkout.shipping-option-item.render-after'
    | 'purchase.checkout.shipping-option-item.details.render'
  >();
  if (
    !api.target ||
    api.isTargetSelected === undefined ||
    (isCheckoutBlock(api) && !api.renderMode)
  ) {
    throw new ExtensionHasNoTargetError(
      'useShippingOptionTarget',
      api.extension.target,
    );
  }

  const shippingOptionTarget = useSubscription(api.target);
  const isTargetSelected = useSubscription(api.isTargetSelected);
  const renderMode = api.renderMode;

  const shippingOption = useMemo(() => {
    return {
      shippingOptionTarget,
      isTargetSelected,
      renderMode,
    };
  }, [shippingOptionTarget, isTargetSelected, renderMode]);

  return shippingOption;
}
