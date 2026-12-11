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

  it('gives the market metafields an empty list', () => {
    const api = createMockCheckoutTargetApi('purchase.checkout.block.render');

    expect(api.localization.marketsMetafields.value).toStrictEqual([]);
  });

  it('gives Thank you targets the market metafields too', () => {
    const api = createMockCheckoutTargetApi('purchase.thank-you.block.render');

    expect(api.localization.marketsMetafields.value).toStrictEqual([]);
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
