import {useMemo} from 'preact/hooks';

import type {
  CartMetafield,
  CartMetafieldIdentifier,
} from '../../api/standard/standard';
import {useCartMetafields} from '../cart-metafields';

import {
  mount,
  createMockSubscribableSignalLike,
  setupGlobalShopifyMock,
  tearDownGlobalShopifyMock,
} from './mount';

// See __mocks__/preact/hooks
jest.mock('preact/hooks');

describe('useCartMetafields', () => {
  afterEach(tearDownGlobalShopifyMock);

  const giftMessage: CartMetafield = {
    namespace: 'custom',
    key: 'gift_message',
    value: 'Happy birthday!',
    type: 'single_line_text_field',
  };

  it('returns the cart metafields that getCartMetafields returns', () => {
    const getCartMetafields = jest.fn(() =>
      createMockSubscribableSignalLike([giftMessage]),
    );
    setupGlobalShopifyMock({getCartMetafields});

    const {value} = mount.hook(() =>
      useCartMetafields([{namespace: 'custom', key: 'gift_message'}]),
    );

    expect(value).toStrictEqual([giftMessage]);
  });

  it('passes the identifiers to getCartMetafields', () => {
    const identifiers = [
      {namespace: 'custom', key: 'gift_message'},
      {namespace: '$app:custom', key: 'delivery_note'},
    ];
    const getCartMetafields = jest.fn(() =>
      createMockSubscribableSignalLike<CartMetafield[]>([]),
    );
    setupGlobalShopifyMock({getCartMetafields});

    mount.hook(() => useCartMetafields(identifiers));

    expect(getCartMetafields).toHaveBeenCalledWith(identifiers);
  });

  it('calls getCartMetafields again only when the identifiers change', () => {
    memoizeByDependencies();
    const getCartMetafields = jest.fn(() =>
      createMockSubscribableSignalLike<CartMetafield[]>([]),
    );
    setupGlobalShopifyMock({getCartMetafields});

    mount.hook(() =>
      useCartMetafields([{namespace: 'custom', key: 'gift_message'}]),
    );
    mount.hook(() =>
      useCartMetafields([{namespace: 'custom', key: 'gift_message'}]),
    );

    expect(getCartMetafields).toHaveBeenCalledTimes(1);

    mount.hook(() =>
      useCartMetafields([{namespace: 'custom', key: 'delivery_note'}]),
    );

    expect(getCartMetafields).toHaveBeenCalledTimes(2);
  });

  it('keys on the namespace and key only', () => {
    memoizeByDependencies();
    const getCartMetafields = jest.fn(() =>
      createMockSubscribableSignalLike<CartMetafield[]>([]),
    );
    setupGlobalShopifyMock({getCartMetafields});

    mount.hook(() =>
      useCartMetafields([{namespace: 'custom', key: 'gift_message'}]),
    );
    mount.hook(() =>
      useCartMetafields([
        {
          namespace: 'custom',
          key: 'gift_message',
          label: 'Gift message',
        } as CartMetafieldIdentifier,
      ]),
    );

    expect(getCartMetafields).toHaveBeenCalledTimes(1);
    expect(getCartMetafields).toHaveBeenCalledWith([
      {namespace: 'custom', key: 'gift_message'},
    ]);
  });
});

/** Makes the mocked `useMemo` reuse its value while its dependencies match. */
function memoizeByDependencies() {
  let memo: {dependencies: readonly unknown[]; value: unknown} | undefined;

  jest.mocked(useMemo).mockImplementation((factory, dependencies = []) => {
    if (
      !memo ||
      dependencies.some(
        (dependency, index) =>
          !Object.is(dependency, memo!.dependencies[index]),
      )
    ) {
      memo = {dependencies, value: factory()};
    }

    return memo.value as ReturnType<typeof factory>;
  });
}
