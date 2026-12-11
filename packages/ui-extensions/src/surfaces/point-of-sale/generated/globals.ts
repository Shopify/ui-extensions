// Generated from the POS extension contracts. Do not edit.

import type {NavigationCurrentEntryChangeEvent, NavigationHistoryEntry, NavigationNavigateOptions, NavigationSuccessEvent} from './types';

export interface Navigation {
  /**
   * Registers an event listener for navigation events. Use to track navigation changes, update UI state based on the current location, or implement analytics for navigation patterns.
   *
   * `currententrychange`: Fires when the active history entry changes, such as when the user navigates to a different screen within the extension modal. This can happen before the screen finishes appearing. Listeners receive the previous history entry in `event.from`.
   * @param type The event type to listen for.
   * @param cb The callback function invoked when the event fires, with the event's object.
   */
  addEventListener(type: 'currententrychange', cb: (event: NavigationCurrentEntryChangeEvent) => void): void;
  /**
   * Registers an event listener for navigation events. Use to track navigation changes, update UI state based on the current location, or implement analytics for navigation patterns.
   *
   * `navigatesuccess`: Fires after the extension screen becomes active and finishes its native transition. The callback receives a standard `Event`, not a history entry. When navigating back, register the listener on the screen that will reappear: the departing screen is removed and cannot receive the completion event. Older POS builds without support for this event do not emit it.
   * @param type The event type to listen for.
   * @param cb The callback function invoked when the event fires, with the event's object.
   */
  addEventListener(type: 'navigatesuccess', cb: (event: NavigationSuccessEvent) => void): void;
  /**
   * Navigates to the previous entry in the history list. Use for implementing back buttons, breadcrumb navigation, or allowing users to return to previous screens in multi-step workflows.
   */
  back(): void;
  /**
   * Whether the history has an entry before the current one. POS keeps the back stack of the modal and does not give its depth to the extension, so this is always `false`, as on POS's web host. Use `navigation.back()` to go back.
   */
  canGoBack: boolean;
  /**
   * Returns a `NavigationHistoryEntry` object representing the location the user is currently navigated to. Use to access current URL, navigation state, or implement navigation-aware functionality based on the current location.
   */
  currentEntry: NavigationHistoryEntry & {
    /**
     * Returns a clone of the available state associated with this history entry. Use to retrieve navigation state data that was passed during navigation or to implement state-based navigation logic.
     */
    getState(): unknown;
  };
  /**
   * Navigates to a specific URL, updating any provided state in the history entries list. The promise does not wait for the native screen transition to finish; listen for `navigatesuccess` on the screen that becomes active to know when it has finished appearing. Use for programmatic navigation between screens, implementing custom navigation controls, or deep-linking to specific modal states.
   * @param url The URL to navigate to.
   * @param options Optional state to store in the resulting navigation history entry.
   */
  navigate(url: string, options?: NavigationNavigateOptions): Promise<void>;
  /**
   * Removes a previously registered event listener. The callback reference must match the one passed to `addEventListener`. Use to clean up event listeners when they are no longer needed, such as when a component unmounts or navigation tracking should be disabled.
   *
   * `currententrychange`: Fires when the active history entry changes, such as when the user navigates to a different screen within the extension modal. This can happen before the screen finishes appearing. Listeners receive the previous history entry in `event.from`.
   * @param type The event type to remove the listener for.
   * @param cb The callback function to remove. Must be the same function reference that was passed to `addEventListener`.
   */
  removeEventListener(type: 'currententrychange', cb: (event: NavigationCurrentEntryChangeEvent) => void): void;
  /**
   * Removes a previously registered event listener. The callback reference must match the one passed to `addEventListener`. Use to clean up event listeners when they are no longer needed, such as when a component unmounts or navigation tracking should be disabled.
   *
   * `navigatesuccess`: Fires after the extension screen becomes active and finishes its native transition. The callback receives a standard `Event`, not a history entry. When navigating back, register the listener on the screen that will reappear: the departing screen is removed and cannot receive the completion event. Older POS builds without support for this event do not emit it.
   * @param type The event type to remove the listener for.
   * @param cb The callback function to remove. Must be the same function reference that was passed to `addEventListener`.
   */
  removeEventListener(type: 'navigatesuccess', cb: (event: NavigationSuccessEvent) => void): void;
  /**
   * Does nothing. POS keeps the state of each history entry, and the extension cannot change it, as on POS's web host.
   * @param options Ignored. In a browser, its `state` becomes the state of the current entry.
   */
  updateCurrentEntry(options?: unknown): void;
}

export interface Window {
  /**
   * Closes the extension screen and dismisses the modal interface. Use to programmatically close the modal after completing a workflow, canceling an operation, or when user action is no longer required. This provides the same behavior as the user dismissing the modal through the UI.
   */
  close(): void;
}

declare global {
  // @ts-expect-error lib.dom declares `navigation` too; the POS `Navigation` replaces it.
  const navigation: Navigation;
}
