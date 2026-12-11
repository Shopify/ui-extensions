// Generated from the POS extension contracts. Do not edit.

/// <reference lib="DOM" />

import type {ComponentChildren, IntrinsicElementProps} from './shared.d.ts';
import type {TabPanelProps} from '../types';

/**
 * Represents content associated with a selected tab.
 */
export interface TabPanelJSXProps extends TabPanelProps {
  /**
   * The child elements to render within this component.
   */
  children?: ComponentChildren;
}

declare const tagName = 's-tab-panel';

declare global {
  interface HTMLElementTagNameMap {
    [tagName]: TabPanelJSXProps & HTMLElement;
  }
}

declare module 'preact' {
  namespace createElement.JSX {
    interface IntrinsicElements {
      [tagName]: IntrinsicElementProps<TabPanelJSXProps>;
    }
  }
}
