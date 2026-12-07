import type {AcceptedAddressInputField} from '@shopify/ui-extensions/checkout';

import {createGetCartMetafieldsResult} from '../checkout';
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

describe('checkout cart metafields factory', () => {
  it('gives getCartMetafields an empty list by default', () => {
    const api = createMockCheckoutTargetApi('purchase.checkout.block.render');

    expect(
      api.getCartMetafields([{namespace: 'custom', key: 'gift_message'}]).value,
    ).toStrictEqual([]);
  });

  it('returns the cart metafields of a createGetCartMetafieldsResult mock', () => {
    const api = createMockCheckoutTargetApi('purchase.checkout.block.render');
    const giftMessage = {
      namespace: 'custom',
      key: 'gift_message',
      value: 'Happy birthday!',
      type: 'single_line_text_field',
    };
    const identifiers = [{namespace: 'custom', key: 'gift_message'}];
    const getCartMetafields = jest
      .spyOn(api, 'getCartMetafields')
      .mockReturnValue(createGetCartMetafieldsResult([giftMessage]));

    expect(api.getCartMetafields(identifiers).value).toStrictEqual([
      giftMessage,
    ]);
    expect(getCartMetafields).toHaveBeenCalledWith(identifiers);
  });
});
