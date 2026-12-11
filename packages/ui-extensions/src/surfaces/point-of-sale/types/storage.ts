import type {ReadonlySignalLike} from '../../../shared';

/**
 * @publicDocs
 */
export class StorageError extends Error {
  public name = 'StorageError';
  constructor(
    public code:
      | 'RecordsCount'
      | 'RecordSize'
      | 'KeyType'
      | 'KeySize'
      | 'PartitionSize'
      | 'ScopeUnavailable',
    message: string,
  ) {
    super(message);
  }
}
/**
 * Which storage a call uses. `'extension'`, the default, is the extension's own storage. `'app'` is storage shared by all of the app's extensions on the device, available from API version 2027-01. It starts empty: nothing is copied from an extension's own storage.
 * @publicDocs
 */
export type StorageScope = 'extension' | 'app';

/**
 * Options for a storage call.
 * @publicDocs
 */
export interface StorageOptions {
  /**
   * The storage the call uses. Defaults to `'extension'`, the extension's own storage.
   */
  scope?: StorageScope;
}

/**
 * Defines the storage interface for persisting extension data across sessions.
 *
 * Each call uses the extension's own storage unless its options name `{scope: 'app'}`, the storage shared by all of the app's extensions. From API version 2027-01, the app's shared storage and each of its extensions' own storage share one quota on the device.
 * @publicDocs
 */
export interface Storage<
  BaseStorageTypes extends Record<string, any> = Record<string, unknown>,
> {
  /**
   * Reactive access to storage values as Subscribables.
   *
   * Each key is exposed as a `ReadonlySignalLike<T | undefined>`, enabling cross-target
   * reactivity. One extension target can subscribe to a key and react when
   * another target updates it via `set()` or `delete()`.
   *
   * The `value` property provides synchronous, reactive access to the current stored
   * value. It is not preloaded: storage hydrates asynchronously, so `value` is
   * `undefined` until the key has been loaded.
   * The `subscribe()` method registers a callback that fires whenever the value
   * changes, including changes made by other extension targets within the same app.
   *
   * `current.<key>` reads the extension's own storage. Call `current({scope: 'app'})` to read the storage shared by all of the app's extensions; each storage has its own values.
   *
   * @example Cross-target reactivity
   * ```typescript
   * // In one extension target:
   * await shopify.storage.set('syncStatus', 'complete');
   *
   * // In another target:
   * const status = shopify.storage.current.syncStatus.value; // 'complete'
   * const unsubscribe = shopify.storage.current.syncStatus.subscribe((value) => {
   *   // Reacts when another target updates this key
   * });
   * ```
   *
   * @example Sharing a value with the app's other extensions
   * ```typescript
   * // In one extension:
   * await shopify.storage.set('loyaltyCustomer', customer, {scope: 'app'});
   *
   * // In another extension of the same app:
   * const shared = shopify.storage.current({scope: 'app'}).loyaltyCustomer.value;
   * ```
   */
  current: StorageCurrent<BaseStorageTypes>;

  /**
   * Stores a value under the specified key, overwriting any existing value. Values must be JSON-serializable and return `StorageError` when storage limits are exceeded. Commonly used for storing user preferences, caching API responses, or passing contextual data from tiles to modals.
   *
   * @param key - The key to set the value for.
   * @param value - The value to set for the key.
   * @param options - The storage to write to; the extension's own storage by default.
   * @throws StorageError when:
   * - Maximum number of records is exceeded (`code: 'RecordsCount'`)
   * - Individual record size exceeds the limit (`code: 'RecordSize'`)
   * - Key is not a string (`code: 'KeyType'`)
   * - Key size exceeds the limit (`code: 'KeySize'`)
   * - The app's total stored size, across its shared storage and each extension's own, would exceed the limit (`code: 'PartitionSize'`)
   * - `{scope: 'app'}` is used where app storage isn't available (`code: 'ScopeUnavailable'`)
   */
  set<
    StorageTypes extends BaseStorageTypes = BaseStorageTypes,
    Keys extends keyof StorageTypes = keyof StorageTypes,
  >(
    key: Keys,
    value: StorageTypes[Keys],
    options?: StorageOptions,
  ): Promise<void>;

  /**
   * Retrieves the value associated with a key, returning `undefined` if the key doesn't exist. Always handle the `undefined` case by providing fallback values or conditional logic. Commonly used for loading user preferences, retrieving cached data, or accessing contextual information passed between extension targets.
   *
   * @param key - The key to get the value for.
   * @param options - The storage to read from; the extension's own storage by default.
   * @returns The value of the key.
   * @throws StorageError when the key isn't a string or exceeds its allotted size, or when `{scope: 'app'}` is used where app storage isn't available.
   */
  get<
    StorageTypes extends BaseStorageTypes = BaseStorageTypes,
    Keys extends keyof StorageTypes = keyof StorageTypes,
  >(
    key: Keys,
    options?: StorageOptions,
  ): Promise<StorageTypes[Keys] | undefined>;

  /**
   * Clears all data from storage, removing all key-value pairs. With `{scope: 'app'}` it clears the storage shared by all of the app's extensions, and leaves each extension's own storage.
   *
   * @param options - The storage to clear; the extension's own storage by default.
   */
  clear: (options?: StorageOptions) => Promise<void>;

  /**
   * Deletes a specific key from storage and returns `true` if the key existed, `false` if it didn't exist. Returns `false` for non-existent keys rather than throwing an error. Commonly used for cleaning up temporary workflow data, removing expired cache entries, or handling user preference changes.
   *
   * @param key - The key to delete.
   * @param options - The storage to delete from; the extension's own storage by default.
   */
  delete<
    StorageTypes extends BaseStorageTypes = BaseStorageTypes,
    Keys extends keyof StorageTypes = keyof StorageTypes,
  >(
    key: Keys,
    options?: StorageOptions,
  ): Promise<boolean>;

  /**
   * Retrieves all stored key-value pairs as an array of tuples, preserving original data types. Returns all data at once which may impact memory usage with large datasets. Commonly used for debugging storage contents, implementing data export features, or performing bulk operations across stored data.
   *
   * @param options - The storage to list; the extension's own storage by default.
   * @returns An array containing all the keys and values in the storage.
   */
  entries<
    StorageTypes extends BaseStorageTypes = BaseStorageTypes,
    Keys extends keyof StorageTypes = keyof StorageTypes,
  >(
    options?: StorageOptions,
  ): Promise<[Keys, StorageTypes[Keys]][]>;
}

/**
 * Provides reactive, subscribable access to individual storage keys.
 *
 * Each property is a `ReadonlySignalLike` that reflects the current value of the
 * corresponding storage key. Values are `undefined` when the key does not exist
 * or is being loaded asynchronously.
 *
 * Mutations are performed through the existing `Storage` methods (`set`,
 * `delete`, `clear`, etc.) — `SubscribableStorage` is read-only and reactive.
 */
export type SubscribableStorage<
  BaseStorageTypes extends Record<string, any> = Record<string, unknown>,
> = {
  readonly [K in keyof BaseStorageTypes]: ReadonlySignalLike<
    BaseStorageTypes[K] | undefined
  >;
};

/**
 * `shopify.storage.current`: the extension's own storage by key, as `current.<key>`, and callable with options to read another storage, as `current({scope: 'app'}).<key>`.
 * @publicDocs
 */
export type StorageCurrent<
  BaseStorageTypes extends Record<string, any> = Record<string, unknown>,
> = SubscribableStorage<BaseStorageTypes> &
  ((options: StorageOptions) => SubscribableStorage<BaseStorageTypes>);
