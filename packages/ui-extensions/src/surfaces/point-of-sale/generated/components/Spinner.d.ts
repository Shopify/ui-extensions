// Generated from the POS extension contracts. Do not edit.

/// <reference lib="DOM" />

import type {IntrinsicElementProps} from './shared.d.ts';
import type {SpinnerProps} from '../types';

/**
 * A spinner that indicates loading progress.
 */
export interface SpinnerJSXProps extends SpinnerProps {}

declare const tagName = 's-spinner';

declare global {
  interface HTMLElementTagNameMap {
    [tagName]: SpinnerJSXProps & HTMLElement;
  }
}

declare module 'preact' {
  namespace createElement.JSX {
    interface IntrinsicElements {
      [tagName]: IntrinsicElementProps<SpinnerJSXProps>;
    }
  }
}
