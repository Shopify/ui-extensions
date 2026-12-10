import {useCartLineTarget} from '../cart-line-target';
import {useDeliveryGroupListTarget} from '../delivery-group-list-target';
import {useDeliverySelectionGroups} from '../delivery-selection-groups';
import {usePickupLocationOptionTarget} from '../pickup-location-option-target';
import {useShippingOptionTarget} from '../shipping-option-target';
import {useTarget} from '../target';
import {
  mount,
  createMockSubscribableSignalLike,
  setupGlobalShopifyMock,
  tearDownGlobalShopifyMock,
} from './mount';

jest.mock('preact/hooks');

describe('target hooks on a checkout block', () => {
  afterEach(tearDownGlobalShopifyMock);

  const cartLine = {id: 'line-1'};
  const shipping = {handle: 'shipping-1'};
  const pickup = {handle: 'pickup-1'};
  const groups = {groupType: 'oneTimePurchase' as const, deliveryGroups: []};
  const selections: never[] = [];
  const isTargetSelected = createMockSubscribableSignalLike(false);

  it.each([
    [
      'cart line',
      {target: createMockSubscribableSignalLike(cartLine)},
      cartLine,
    ],
    [
      'shipping option',
      {
        target: createMockSubscribableSignalLike(shipping),
        isTargetSelected,
        renderMode: {overlay: false},
      },
      shipping,
    ],
    [
      'pickup location',
      {target: createMockSubscribableSignalLike(pickup), isTargetSelected},
      pickup,
    ],
    [
      'shipping list',
      {
        target: createMockSubscribableSignalLike(groups),
        deliverySelectionGroups: createMockSubscribableSignalLike(selections),
      },
      groups,
    ],
    [
      'pickup list',
      {isLocationFormVisible: createMockSubscribableSignalLike(false)},
      undefined,
    ],
    ['unslotted', {}, undefined],
  ] as const)(
    'exposes only the matching target API for %s',
    (slot, api, expected) => {
      setupGlobalShopifyMock(api);

      const hooks = [
        ['shipping list', useDeliveryGroupListTarget],
        ['shipping list', useDeliverySelectionGroups, selections],
        ['cart line', useCartLineTarget],
        ['cart line', useTarget],
        [
          'shipping option',
          () => useShippingOptionTarget().shippingOptionTarget,
        ],
        [
          'pickup location',
          () => usePickupLocationOptionTarget().pickupLocationOptionTarget,
        ],
      ] as const;
      for (const [placement, read, value = expected] of hooks) {
        const readTarget = () => mount.hook(() => read()).value;
        if (placement === slot) {
          expect(readTarget()).toBe(value);
        } else {
          expect(readTarget).toThrow(
            expect.objectContaining({name: 'ExtensionHasNoTargetError'}),
          );
        }
      }
    },
  );
});
