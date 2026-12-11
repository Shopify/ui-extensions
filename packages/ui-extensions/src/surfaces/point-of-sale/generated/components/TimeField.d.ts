// Generated from the POS extension contracts. Do not edit.

/// <reference lib="DOM" />

import type {IntrinsicElementProps} from './shared.d.ts';
import type {TimeFieldProps} from '../types';

/**
 * Collects a time value.
 */
export interface TimeFieldJSXProps extends TimeFieldProps {}

declare const tagName = 's-time-field';

declare global {
  interface HTMLElementTagNameMap {
    [tagName]: TimeFieldJSXProps & HTMLElement;
  }
}

declare module 'preact' {
  namespace createElement.JSX {
    interface IntrinsicElements {
      [tagName]: IntrinsicElementProps<TimeFieldJSXProps>;
    }
  }
}
