import type {AcceptedAddressInputField} from '@shopify/ui-extensions/checkout';

import {createMockCheckoutTargetApi} from '../checkout/factories';

const FLAT_ADDRESS_INPUT_FIELDS: AcceptedAddressInputField[] = [
  'firstName',
  'lastName',
  'company',
  'address1',
  'address2',
  'city',
  'provinceCode',
  'zip',
  'countryCode',
  'phone',
];

describe('checkout localization factory', () => {
  it('gives the default country the flat address input fields', () => {
    const api = createMockCheckoutTargetApi('purchase.checkout.block.render');

    expect(api.localization.country.value).toStrictEqual({
      isoCode: 'US',
      acceptedAddressInputFields: FLAT_ADDRESS_INPUT_FIELDS,
    });
  });
});

describe('address autocomplete factories', () => {
  it('suggest target carries the flat address input fields', () => {
    const api = createMockCheckoutTargetApi(
      'purchase.address-autocomplete.suggest',
    );

    expect(api.target.acceptedAddressInputFields).toStrictEqual(
      FLAT_ADDRESS_INPUT_FIELDS,
    );
  });

  it('format-suggestion target carries the flat address input fields', () => {
    const api = createMockCheckoutTargetApi(
      'purchase.address-autocomplete.format-suggestion',
    );

    expect(api.target.acceptedAddressInputFields).toStrictEqual(
      FLAT_ADDRESS_INPUT_FIELDS,
    );
  });
});

describe('checkout cart metafields factory', () => {
  it('gives getCartMetafields an empty list by default', () => {
    const api = createMockCheckoutTargetApi('purchase.checkout.block.render');

    expect(
      api.getCartMetafields([{namespace: 'custom', key: 'gift_message'}]).value,
    ).toStrictEqual([]);
  });
});
