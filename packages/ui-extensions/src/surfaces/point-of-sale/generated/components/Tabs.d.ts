// Generated from the POS extension contracts. Do not edit.

/// <reference lib="DOM" />

import type {ComponentChildren, IntrinsicElementProps} from './shared.d.ts';
import type {TabsProps} from '../types';

/**
 * Groups related content into selectable tabbed views.
 */
export interface TabsJSXProps extends TabsProps {
  /**
   * The child elements to render within this component.
   */
  children?: ComponentChildren;
}

declare const tagName = 's-tabs';

declare global {
  interface HTMLElementTagNameMap {
    [tagName]: TabsJSXProps & HTMLElement;
  }
}

declare module 'preact' {
  namespace createElement.JSX {
    interface IntrinsicElements {
      [tagName]: IntrinsicElementProps<TabsJSXProps>;
    }
  }
}
