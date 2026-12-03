import type {ExtensionCapability} from '@shopify/ui-extensions/point-of-sale';

import {getExtension} from '../index';
import type {ApiForTarget} from '../targets';
import {createMockPosTargetApi} from '../point-of-sale/factories';

import {createTestSandbox, type TestSandbox} from './helpers';
import {assertType, type Equals} from './type-assertions';

// Every POS target requires `extension.capabilities` with a non-nullable array value.
assertType<
  Equals<
    ApiForTarget<'pos.cart.validations.resolution.render'>['extension']['capabilities']['value'],
    ExtensionCapability[]
  >
>();
assertType<
  Equals<
    ApiForTarget<'pos.payment.validations.resolution.render'>['extension']['capabilities']['value'],
    ExtensionCapability[]
  >
>();
assertType<
  Equals<
    ApiForTarget<'pos.home.tile.render'>['extension']['capabilities']['value'],
    ExtensionCapability[]
  >
>();
assertType<
  Equals<
    ApiForTarget<'pos.app.ready.data'>['extension']['capabilities']['value'],
    ExtensionCapability[]
  >
>();

describe('POS extension capabilities', () => {
  it.each([
    'pos.cart.validations.resolution.render',
    'pos.payment.validations.resolution.render',
    'pos.home.tile.render',
    'pos.home.modal.render',
    'pos.app.ready.data',
  ] as const)('%s defaults to an empty capability array', (target) => {
    const api = createMockPosTargetApi(target);

    expect(api.extension.capabilities.value).toStrictEqual([]);
  });

  describe.each([
    'pos.cart.validations.resolution.render',
    'pos.payment.validations.resolution.render',
    'pos.home.tile.render',
  ] as const)('extension.shopify (%s)', (target) => {
    let sandbox: TestSandbox;

    beforeEach(() => {
      sandbox = createTestSandbox();
      sandbox.placeToml({target});
    });

    afterEach(() => {
      sandbox.destroy();
    });

    it('lets a test grant block_checkout', () => {
      const extension = getExtension(target, {
        configSearchDir: sandbox.tempDir,
      });
      extension.setUp();

      extension.shopify.extension.capabilities.value = ['block_checkout'];

      expect(
        (globalThis as any).shopify.extension.capabilities.value,
      ).toStrictEqual(['block_checkout']);
    });
  });
});
