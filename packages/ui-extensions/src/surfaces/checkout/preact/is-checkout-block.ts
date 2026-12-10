import type {
  ApiForExtension,
  RenderExtensionTarget,
} from '../extension-targets';

export function isCheckoutBlock(
  api: ApiForExtension<RenderExtensionTarget>,
): api is ApiForExtension<
  'purchase.checkout.block.render' | 'Checkout::Dynamic::Render'
> {
  const target = api.extension?.target;
  return (
    target === 'purchase.checkout.block.render' ||
    target === 'Checkout::Dynamic::Render'
  );
}
