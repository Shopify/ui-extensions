// Generated from the POS extension contracts. Do not edit.

/// <reference lib="DOM" />

import type {IntrinsicElementProps} from './shared.d.ts';
import type {DateFieldProps} from '../types';

/**
 * Collects date input as text.
 */
export interface DateFieldJSXProps extends DateFieldProps {}

declare const tagName = 's-date-field';

declare global {
  interface HTMLElementTagNameMap {
    [tagName]: DateFieldJSXProps & HTMLElement;
  }
}

declare module 'preact' {
  namespace createElement.JSX {
    interface IntrinsicElements {
      [tagName]: IntrinsicElementProps<DateFieldJSXProps>;
    }
  }
}
