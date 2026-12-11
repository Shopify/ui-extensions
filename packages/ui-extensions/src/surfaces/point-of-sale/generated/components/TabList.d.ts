// Generated from the POS extension contracts. Do not edit.

/// <reference lib="DOM" />

import type {ComponentChildren, IntrinsicElementProps} from './shared.d.ts';
import type {TabListProps} from '../types';

/**
 * Provides a list of tabs for a tabs component.
 */
export interface TabListJSXProps extends TabListProps {
  /**
   * The child elements to render within this component.
   */
  children?: ComponentChildren;
}

declare const tagName = 's-tab-list';

declare global {
  interface HTMLElementTagNameMap {
    [tagName]: TabListJSXProps & HTMLElement;
  }
}

declare module 'preact' {
  namespace createElement.JSX {
    interface IntrinsicElements {
      [tagName]: IntrinsicElementProps<TabListJSXProps>;
    }
  }
}
