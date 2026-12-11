// Generated from the POS extension contracts. Do not edit.

/// <reference lib="DOM" />

import type {IntrinsicElementProps} from './shared.d.ts';
import type {DateSpinnerProps} from '../types';

/**
 * Lets merchants select a date using spinner controls.
 */
export interface DateSpinnerJSXProps extends DateSpinnerProps {}

declare const tagName = 's-date-spinner';

declare global {
  interface HTMLElementTagNameMap {
    [tagName]: DateSpinnerJSXProps & HTMLElement;
  }
}

declare module 'preact' {
  namespace createElement.JSX {
    interface IntrinsicElements {
      [tagName]: IntrinsicElementProps<DateSpinnerJSXProps>;
    }
  }
}
