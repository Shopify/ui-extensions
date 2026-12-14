import {useMemo} from 'preact/hooks';

import type {
  CartMetafield,
  CartMetafieldIdentifier,
} from '../api/standard/standard';
import type {RenderExtensionTarget} from '../extension-targets';

import {useApi} from './api';
import {useSubscription} from './subscription';

/**
 * Returns the cart metafields matching the given namespace and key pairs.
 *
 * Unlike `useAppMetafields`, the keys don't have to be declared in
 * `shopify.extension.toml`, so you can read metafields whose keys are only
 * known at runtime, such as ones the merchant configured.
 *
 * @arg {CartMetafieldIdentifier[]} identifiers - The namespace and key pairs of the cart metafields to read.
 * @publicDocs
 */
export function useCartMetafields<
  Target extends RenderExtensionTarget = RenderExtensionTarget,
>(identifiers: CartMetafieldIdentifier[]): CartMetafield[] {
  const api = useApi<Target>();

  // Key on the namespaces and keys: callers usually pass a new inline array.
  const serializedIdentifiers = JSON.stringify(
    identifiers.map(({namespace, key}) => ({namespace, key})),
  );

  const cartMetafields = useMemo(
    () =>
      api.getCartMetafields(
        JSON.parse(serializedIdentifiers) as CartMetafieldIdentifier[],
      ),
    [api, serializedIdentifiers],
  );

  return useSubscription(cartMetafields);
}
