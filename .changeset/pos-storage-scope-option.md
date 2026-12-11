---
'@shopify/ui-extensions': minor
---

POS UI extensions 2027-01: `shopify.storage` takes an optional `{scope}` in place of app-scoped storage with read-only data. Each call uses the extension's own storage unless its options name `{scope: 'app'}`, the storage shared by all of the app's extensions, which starts empty. `get`, `set`, `delete`, `clear` and `entries` take `options?: StorageOptions`, and `current` is also callable: `current({scope: 'app'}).<key>`. New types `StorageScope`, `StorageOptions` and `StorageCurrent`. `StorageError` drops the `ReadOnlyKey` code and adds `ScopeUnavailable`, for `{scope: 'app'}` where app storage isn't available.
