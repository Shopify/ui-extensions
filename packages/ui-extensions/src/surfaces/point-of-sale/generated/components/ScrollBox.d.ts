// Generated from the POS extension contracts. Do not edit.

/// <reference lib="DOM" />

import type {ComponentChildren, IntrinsicElementProps} from './shared.d.ts';
import type {ScrollBoxProps} from '../types';

/**
 * Provides a scrollable container for overflowing content.
 */
export interface ScrollBoxJSXProps extends ScrollBoxProps {
  /**
   * The child elements to render within this component.
   */
  children?: ComponentChildren;
}

declare const tagName = 's-scroll-box';

declare global {
  interface HTMLElementTagNameMap {
    [tagName]: ScrollBoxJSXProps & HTMLElement;
  }
}

declare module 'preact' {
  namespace createElement.JSX {
    interface IntrinsicElements {
      [tagName]: IntrinsicElementProps<ScrollBoxJSXProps>;
    }
  }
}
