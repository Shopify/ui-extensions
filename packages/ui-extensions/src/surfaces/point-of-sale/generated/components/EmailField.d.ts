// Generated from the POS extension contracts. Do not edit.

/// <reference lib="DOM" />

import type {IntrinsicElementProps} from './shared.d.ts';
import type {EmailFieldProps} from '../types';

/**
 * Collects and validates email address input.
 */
export interface EmailFieldJSXProps extends EmailFieldProps {}

declare const tagName = 's-email-field';

declare global {
  interface HTMLElementTagNameMap {
    [tagName]: EmailFieldJSXProps & HTMLElement;
  }
}

declare module 'preact' {
  namespace createElement.JSX {
    interface IntrinsicElements {
      [tagName]: IntrinsicElementProps<EmailFieldJSXProps>;
    }
  }
}
