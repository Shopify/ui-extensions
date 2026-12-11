// Generated from the POS extension contracts. Do not edit.

/// <reference lib="DOM" />

import type {IntrinsicElementProps} from './shared.d.ts';
import type {TextAreaProps} from '../types';

/**
 * Collects multi-line text input from the merchant.
 */
export interface TextAreaJSXProps extends TextAreaProps {}

declare const tagName = 's-text-area';

declare global {
  interface HTMLElementTagNameMap {
    [tagName]: TextAreaJSXProps & HTMLElement;
  }
}

declare module 'preact' {
  namespace createElement.JSX {
    interface IntrinsicElements {
      [tagName]: IntrinsicElementProps<TextAreaJSXProps>;
    }
  }
}
