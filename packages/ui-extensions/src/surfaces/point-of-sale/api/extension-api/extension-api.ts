import type {ApiVersion, ReadonlySignalLike} from '../../../../shared';

/**
 * A capability that the merchant and Shopify can grant a POS UI extension.
 *
 * - `block_checkout`: The merchant allowed this extension to block the
 *   checkout flow, for cart and payment validations. Whether an event can
 *   block still depends on its own `blocking` declaration.
 *
 * @private
 */
export type ExtensionCapability = 'block_checkout';

/**
 * The Extension API lets you read metadata about the currently running
 * extension. Use it to implement version-aware behaviour or to identify which
 * target is active when the same extension module is registered against
 * multiple targets. Access these properties through `shopify.extension`.
 *
 * @example
 * <caption>Read the API version, published version, and active target</caption>
 * <description>Display the configured API version, the published app version this build was deployed in, and the active extension target. Use `shopify.extension.apiVersion` for version-aware logic, `shopify.extension.version` to report which build a merchant is running, and `shopify.extension.target` when a single module handles multiple targets.</description>
 * ```jsx
 * const Extension = () => {
 *   const {apiVersion, version, target} = shopify.extension;
 *   return (
 *     <s-page heading="Extension Info">
 *       <s-stack direction="block">
 *         <s-text>API Version: {apiVersion}</s-text>
 *         <s-text>Version: {version ?? 'development build'}</s-text>
 *         <s-text>Target: {target}</s-text>
 *       </s-stack>
 *     </s-page>
 *   );
 * };
 * ```
 * @publicDocs
 */
export interface ExtensionApiContent<T> {
  /**
   * The API version that was set in the extension configuration file.
   *
   * @example '2026-01', '2026-04'
   */
  apiVersion: ApiVersion;
  /**
   * The extension target that is currently running, as configured in the
   * extension's `shopify.extension.toml` file.
   *
   * @example 'pos.home.tile.render', 'pos.home.modal.render'
   */
  target: T;
  /**
   * The name of the published app version that this extension was deployed in.
   * This is the same name shown on the Versions page of your dev dashboard, and
   * the name you choose when you run `shopify app deploy`.
   *
   * Use it to tell which build of your extension a merchant is running. POS
   * caches extension bundles and runs them offline, so a device can stay on an
   * older version for some time after you deploy a new one.
   *
   * This is an opaque name, not a version number. Compare it for equality; don't
   * sort it or read parts out of it.
   *
   * `undefined` when the extension runs from a local development server, because
   * a build that hasn't been deployed has no published version.
   *
   * @example 'restaurant-table-manager-2', 'casa-loyalty-493'
   */
  version?: string;
  /**
   * The capabilities that the merchant and Shopify currently grant this
   * extension. The value is the same on every target of the extension, is
   * always an array (never `undefined`), and can change while the extension
   * runs, so subscribe to it.
   *
   * It's informational. POS enforces blocking itself, so reading or ignoring
   * it changes nothing that POS does.
   *
   * - `[]`: the extension has no granted capabilities.
   * - `'block_checkout'`: the extension declares at least one intercept with
   *   `blocking = true`, and the merchant allowed the app to block checkout.
   *   It covers the checkout flow, not each event: an event that doesn't
   *   declare blocking still can't return a blocking `ERROR`.
   *
   * Return the same validation results whether or not `block_checkout` is
   * granted. Without it, POS shows the `ERROR` validations of blocking events
   * as non-blocking.
   *
   * Available from API version 2027-01.
   *
   * @private
   */
  capabilities: ReadonlySignalLike<ExtensionCapability[]>;
}

/**
 * The `ExtensionApi` object provides metadata about the currently running
 * extension, including the configured API version, the published app version it
 * was deployed in, and the active extension target. Access these properties
 * through `shopify.extension`.
 * @publicDocs
 */
export interface ExtensionApi<T> {
  extension: ExtensionApiContent<T>;
}
