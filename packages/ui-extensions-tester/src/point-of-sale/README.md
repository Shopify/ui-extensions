# 🛍️ Point of Sale helpers

Surface-specific helpers for testing point of sale (POS) UI extensions. Import from `@shopify/ui-extensions-tester/point-of-sale`.

```ts
import {
  createCartLineItem,
  createStorage,
  createResult,
} from '@shopify/ui-extensions-tester/point-of-sale';
```

## Mocking session data

For targets using the Session API in 2026-10, the mock exposes `session.staffMember.value` with a default of `{id: 1}`. Set `extension.shopify.session.staffMember.value` before rendering to test a different pinned-in staff member, or set it to `undefined` to test when no staff member is pinned in.

`session.currentSession.staffMemberId` is no longer exposed. Receipt header and footer targets retain their separate `session.staffMemberId` snapshot, which defaults to `1`.

## Mocking extension capabilities

For POS targets, the mock exposes `extension.capabilities.value` with a default of `[]`, meaning no capabilities are granted. Set `extension.shopify.extension.capabilities.value` before rendering to test a granted capability, such as `['block_checkout']`.

## Mocking app events

The tester mocks `shopify.appEvents.emit()` for POS render and action targets and for `pos.app.ready.data`. It resolves with `{success: true}` without sending an event. Override `emit` to test an error result. Receipt targets have no `appEvents` mock.

## 🛒 Mocking cart line items

Use `createCartLineItem()` to build POS cart line data, then assign it to the cart mock:

```ts
import {createCartLineItem} from '@shopify/ui-extensions-tester/point-of-sale';

extension.shopify.cart.current.value.lineItems = [
  createCartLineItem({
    title: 'Widget',
    quantity: 3,
  }),
  createCartLineItem({
    title: 'Gadget',
    quantity: 1,
  }),
];

await extension.render();

const tile =
  document.body.querySelector('s-tile')!;
expect(tile.getAttribute('subheading')).toEqual(
  '4 item(s)',
);
```

## 💾 Mocking storage

POS storage is a typed key-value store:

```ts
import {createStorage} from '@shopify/ui-extensions-tester/point-of-sale';

extension.shopify.storage = createStorage({
  'last-synced': '2026-01-01',
});
```

## 🔒 Mocking cart mutations

The target API mock includes asynchronous stubs for Cart API mutations, including `updateLineItemQuantity`. Replace a stub with a spy when you need to verify a call:

```ts
const updateLineItemQuantity = vi.spyOn(
  extension.shopify.cart,
  'updateLineItemQuantity',
);

await extension.shopify.cart.updateLineItemQuantity(
  'line-item-uuid',
  2,
);

expect(
  updateLineItemQuantity,
).toHaveBeenCalledWith('line-item-uuid', 2);
```

For mutations that return data, replace the function with `vi.fn()` and use `createResult()` to build typed return values. The first argument is the mutation name; the second is an optional result override.

```ts
import {
  createResult,
  createCartLineItem,
} from '@shopify/ui-extensions-tester/point-of-sale';

extension.shopify.cart.bulkCartUpdate = vi
  .fn()
  .mockResolvedValue(
    createResult('bulkCartUpdate', {
      subtotal: '10.00',
      taxTotal: '1.00',
      grandTotal: '11.00',
      cartDiscounts: [],
      lineItems: [
        createCartLineItem({title: 'Widget'}),
      ],
      properties: {},
    }),
  );
```

## 🏷️ Mocking metafields

The mock cart and the line items from `createCartLineItem()` start with no metafields. Pass `metafields` to `createCartLineItem()`, or set `extension.shopify.cart.current.value.metafields`, to test how your extension reads them.

On targets that can change the cart, the target API mock includes `shopify.applyMetafieldChange()`. The stub resolves with `{type: 'success'}` for a single change, and with one success result per change for a list. Replace it with `vi.fn()` to return errors:

```ts
extension.shopify.applyMetafieldChange = vi
  .fn()
  .mockResolvedValue([
    {type: 'success'},
    {
      type: 'error',
      message: 'Invalid date value',
    },
  ]);
```

## 📂 Example

See the [point of sale example](../../../../examples/testing/point-of-sale-testing-example) for a fully working extension with a test suite.

## 📖 API reference

### `createCartLineItem(overrides?)`

Creates a mock POS `CartLineItem` with sensible defaults and no metafields. Pass a partial override to customize fields, including `metafields`.

### `createStorage(initialValues?)`

Creates a mock `Storage` instance. Optionally accepts a `Record<string, unknown>` of initial entries.

### `createResult(mutation, result?)`

Creates a typed mock result for a POS mutation API. The `mutation` argument is strongly typed to only accept known mutation names.

Supported mutations:

| Mutation           | Default                     |
| ------------------ | --------------------------- |
| `'bulkCartUpdate'` | Empty cart with zero totals |
