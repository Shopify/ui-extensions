// Generated from the POS extension contracts. Do not edit.

/// <reference lib="DOM" />

import type {IntrinsicElementProps} from './shared.d.ts';
import type {NumberFieldProps} from '../types';

/**
 * Collects numeric input with optional stepper controls.
 */
export interface NumberFieldJSXProps extends NumberFieldProps {}

declare const tagName = 's-number-field';

declare global {
  interface HTMLElementTagNameMap {
    [tagName]: Omit<NumberFieldJSXProps, 'accessory'> & HTMLElement;
  }
}

declare module 'preact' {
  namespace createElement.JSX {
    interface IntrinsicElements {
      [tagName]: IntrinsicElementProps<Omit<NumberFieldJSXProps, 'accessory'>>;
    }
  }
}
