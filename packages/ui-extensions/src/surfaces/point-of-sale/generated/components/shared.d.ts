// Generated from the POS extension contracts. Do not edit.

/// <reference lib="DOM" />

/**
 * The child elements a component renders.
 */
export type ComponentChildren = any;

/**
 * A key that identifies an element among its siblings, for Preact's reconciliation.
 */
export type Key = string | number | any;

/**
 * An object whose `current` holds the element once it is rendered.
 */
export type RefObject<T> = {
  current: T | null;
};

/**
 * A function called with the element once it is rendered, and with `null` when it is removed.
 */
export type RefCallback<T> = (instance: T | null) => void | (() => void);

/**
 * A reference to the underlying DOM element.
 */
export type Ref<T> = RefObject<T> | RefCallback<T> | null;

/**
 * The base props for elements without children, providing key, ref, and slot properties.
 */
export interface BaseElementProps<TClass = HTMLElement> {
  /**
   * A unique identifier for the element in lists. Used by Preact for efficient rendering and reconciliation.
   */
  key?: Key;
  /**
   * A reference to the underlying DOM element. Commonly used to access the element directly for imperative operations.
   */
  ref?: Ref<TClass>;
  /**
   * The named [slot](/docs/api/polaris/using-polaris-web-components#slots) this element should be placed in when used within a web component.
   */
  slot?: Lowercase<string>;
}

/**
 * The base props for elements with children, extending `BaseElementProps` with children support.
 */
export interface BaseElementPropsWithChildren<TClass = HTMLElement> extends BaseElementProps<TClass> {
  /**
   * The child elements to render within this component.
   */
  children?: ComponentChildren;
}

/**
 * The props of a component's Preact intrinsic element: its JSX props plus `key`, `ref`, `slot` and `children`.
 */
export type IntrinsicElementProps<T> = T & BaseElementPropsWithChildren<T & HTMLElement>;
