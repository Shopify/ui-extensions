// Generated from the POS extension contracts. Do not edit.

/// <reference lib="DOM" />

import type {IntrinsicElementProps} from './shared.d.ts';
import type {TextFieldProps} from '../types';

/**
 * Collects single-line text input.
 */
export interface TextFieldJSXProps extends TextFieldProps {}

declare const tagName = 's-text-field';

declare global {
  interface HTMLElementTagNameMap {
    [tagName]: Omit<TextFieldJSXProps, 'accessory'> & HTMLElement;
  }
}

declare module 'preact' {
  namespace createElement.JSX {
    interface IntrinsicElements {
      [tagName]: IntrinsicElementProps<Omit<TextFieldJSXProps, 'accessory'>>;
    }
  }
}
