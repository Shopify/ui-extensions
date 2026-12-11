// Generated from the POS extension contracts. Do not edit.

/// <reference lib="DOM" />

import type {IntrinsicElementProps} from './shared.d.ts';
import type {DatePickerProps} from '../types';

/**
 * Lets merchants select one or more dates from a calendar.
 */
export interface DatePickerJSXProps extends DatePickerProps {}

declare const tagName = 's-date-picker';

declare global {
  interface HTMLElementTagNameMap {
    [tagName]: DatePickerJSXProps & HTMLElement;
  }
}

declare module 'preact' {
  namespace createElement.JSX {
    interface IntrinsicElements {
      [tagName]: IntrinsicElementProps<DatePickerJSXProps>;
    }
  }
}
