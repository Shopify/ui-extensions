// Generated from the POS extension contracts. Do not edit.

/// <reference lib="DOM" />

import type {IntrinsicElementProps} from './shared.d.ts';
import type {TimePickerProps} from '../types';

/**
 * Lets merchants select a time from a picker.
 */
export interface TimePickerJSXProps extends TimePickerProps {}

declare const tagName = 's-time-picker';

declare global {
  interface HTMLElementTagNameMap {
    [tagName]: TimePickerJSXProps & HTMLElement;
  }
}

declare module 'preact' {
  namespace createElement.JSX {
    interface IntrinsicElements {
      [tagName]: IntrinsicElementProps<TimePickerJSXProps>;
    }
  }
}
