import {createMockCustomerAccountTargetApi} from '../customer-account/factories';

describe('customer account order status localization factory', () => {
  it('gives the market metafields an empty list', () => {
    const api = createMockCustomerAccountTargetApi(
      'customer-account.order-status.block.render',
    );

    expect(api.localization.marketsMetafields.value).toStrictEqual([]);
  });
});
