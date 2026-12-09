import {POS_INTERCEPT_NAMES} from '@shopify/ui-extensions/point-of-sale';
import type {
  Cart,
  ExtensionTargets,
  InterceptResult,
  InterceptedPaymentMethod,
  InterceptedPaymentMethodType,
  PaymentValidationTarget,
  PaymentValidationsEvent,
  PaymentValidationsEventData,
  ShopifyInterceptMap,
  ShopifyInterceptor,
} from '@shopify/ui-extensions/point-of-sale';

import {createResult} from '../point-of-sale';

import {assertType, type Equals} from './type-assertions';

type PaymentValidationsResolutionApi =
  ExtensionTargets['pos.payment.validations.resolution.render'] extends {
    api: infer Api;
  }
    ? Api
    : never;

const amount = {amount: '25.00', currencyCode: 'USD'} as const;

const cashEvent: PaymentValidationsEvent = {
  type: POS_INTERCEPT_NAMES.PAYMENT_VALIDATIONS,
  paymentMethod: {type: 'cash'},
  amount,
};

const vaultedCardEvent: PaymentValidationsEvent = {
  type: POS_INTERCEPT_NAMES.PAYMENT_VALIDATIONS,
  paymentMethod: {type: 'vaultedCard'},
  amount,
};

const saleEvent: PaymentValidationsEvent = {
  ...cashEvent,
  cart: createResult('bulkCartUpdate', {grandTotal: '12000.00'}),
};

const largeCashSaleInterceptor: ShopifyInterceptor<'paymentvalidations'> = (
  event,
) => {
  if (
    event.paymentMethod.type !== 'cash' ||
    event.cart?.cartType !== 'Checkout' ||
    Number(event.cart.grandTotal) < 10000
  ) {
    return {operations: []};
  }

  return {
    operations: [
      {
        validationAdd: {
          level: 'WARNING',
          handle: 'large-cash-sale',
          target: '$.payment',
        },
      },
    ],
  };
};

const interceptor: ShopifyInterceptor<'paymentvalidations'> = (event) => {
  if (event.paymentMethod.type !== 'vaultedCard') {
    return {operations: []};
  }

  return {
    operations: [
      {
        validationAdd: {
          level: 'ERROR',
          handle: 'vaulted-card-limit',
          target: '$.payment',
        },
      },
    ],
  };
};

assertType<
  Equals<ShopifyInterceptMap['paymentvalidations'], PaymentValidationsEvent>
>();
assertType<Equals<PaymentValidationsEvent['type'], 'paymentvalidations'>>();
assertType<Equals<InterceptedPaymentMethodType, 'cash' | 'vaultedCard'>>();
assertType<{type: 'cash'} extends InterceptedPaymentMethod ? true : false>();
assertType<
  {type: 'vaultedCard'} extends InterceptedPaymentMethod ? true : false
>();
assertType<{type: 'card'} extends InterceptedPaymentMethod ? false : true>();
assertType<
  Equals<InterceptedPaymentMethod['identifier'], string | undefined>
>();
assertType<
  {
    paymentMethod: {type: 'cash'};
    amount: typeof amount;
  } extends PaymentValidationsEventData
    ? true
    : false
>();
assertType<
  Equals<
    PaymentValidationsEventData['amount'],
    {amount: string; currencyCode: string}
  >
>();
assertType<
  Equals<
    ReturnType<typeof interceptor>,
    InterceptResult<PaymentValidationTarget>
  >
>();
assertType<
  Equals<
    PaymentValidationsResolutionApi['resolution']['event']['value'],
    PaymentValidationsEventData
  >
>();
assertType<
  PaymentValidationsEvent extends PaymentValidationsEventData ? true : false
>();
assertType<Equals<PaymentValidationsEventData['cart'], Cart | undefined>>();
assertType<
  Equals<
    PaymentValidationsResolutionApi['resolution']['event']['value']['cart'],
    Cart | undefined
  >
>();

describe('PaymentValidationsEvent', () => {
  it('keeps the paymentvalidations event name', () => {
    expect(POS_INTERCEPT_NAMES.PAYMENT_VALIDATIONS).toBe('paymentvalidations');
  });

  it('keeps identifier optional, so a cash event needs no new field', () => {
    expect(cashEvent.paymentMethod).not.toHaveProperty('identifier');
  });

  it('keeps cart optional, so an event without a cart still type-checks', () => {
    expect(cashEvent).not.toHaveProperty('cart');
  });

  it('lets an interceptor read the sale cart when the event carries one', () => {
    expect(largeCashSaleInterceptor(cashEvent)).toStrictEqual({
      operations: [],
    });
    expect(largeCashSaleInterceptor(saleEvent)).toStrictEqual({
      operations: [
        {
          validationAdd: {
            level: 'WARNING',
            handle: 'large-cash-sale',
            target: '$.payment',
          },
        },
      ],
    });
  });

  it('lets an interceptor tell vaultedCard attempts from cash attempts', () => {
    expect(interceptor(cashEvent)).toStrictEqual({operations: []});
    expect(interceptor(vaultedCardEvent)).toStrictEqual({
      operations: [
        {
          validationAdd: {
            level: 'ERROR',
            handle: 'vaulted-card-limit',
            target: '$.payment',
          },
        },
      ],
    });
  });
});
