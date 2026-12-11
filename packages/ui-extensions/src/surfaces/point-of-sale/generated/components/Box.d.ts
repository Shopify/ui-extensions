// Generated from the POS extension contracts. Do not edit.

/// <reference lib="DOM" />

import type {ComponentChildren, IntrinsicElementProps} from './shared.d.ts';
import type {BoxProps} from '../types';

/**
 * Provides a generic layout container with sizing and spacing controls.
 */
export interface BoxJSXProps extends BoxProps {
  /**
   * The child elements to render within this component.
   */
  children?: ComponentChildren;
}

declare const tagName = 's-box';

declare global {
  interface HTMLElementTagNameMap {
    [tagName]: BoxJSXProps & HTMLElement;
  }
}

declare module 'preact' {
  namespace createElement.JSX {
    interface IntrinsicElements {
      [tagName]: IntrinsicElementProps<BoxJSXProps>;
    }
  }
}
