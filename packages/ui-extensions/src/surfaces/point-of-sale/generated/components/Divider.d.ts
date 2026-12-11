// Generated from the POS extension contracts. Do not edit.

/// <reference lib="DOM" />

import type {IntrinsicElementProps} from './shared.d.ts';
import type {DividerProps} from '../types';

/**
 * Displays a visual separator between content sections.
 */
export interface DividerJSXProps extends DividerProps {}

declare const tagName = 's-divider';

declare global {
  interface HTMLElementTagNameMap {
    [tagName]: DividerJSXProps & HTMLElement;
  }
}

declare module 'preact' {
  namespace createElement.JSX {
    interface IntrinsicElements {
      [tagName]: IntrinsicElementProps<DividerJSXProps>;
    }
  }
}
