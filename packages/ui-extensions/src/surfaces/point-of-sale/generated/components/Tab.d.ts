// Generated from the POS extension contracts. Do not edit.

/// <reference lib="DOM" />

import type {ComponentChildren, IntrinsicElementProps} from './shared.d.ts';
import type {TabProps} from '../types';

/**
 * Represents an individual tab inside a tabs component. Tab children are text only (`StringChildren`).
 */
export interface TabJSXProps extends TabProps {
  /**
   * The child elements to render within this component.
   */
  children?: ComponentChildren;
}

declare const tagName = 's-tab';

declare global {
  interface HTMLElementTagNameMap {
    [tagName]: TabJSXProps & HTMLElement;
  }
}

declare module 'preact' {
  namespace createElement.JSX {
    interface IntrinsicElements {
      [tagName]: IntrinsicElementProps<TabJSXProps>;
    }
  }
}
