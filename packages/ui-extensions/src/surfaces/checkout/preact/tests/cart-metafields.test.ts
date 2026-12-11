import type {CartMetafield} from '../../api/standard/standard';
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
});
