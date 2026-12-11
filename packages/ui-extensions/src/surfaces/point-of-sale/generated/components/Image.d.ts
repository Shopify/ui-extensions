// Generated from the POS extension contracts. Do not edit.

/// <reference lib="DOM" />

import type {IntrinsicElementProps} from './shared.d.ts';
import type {ImageProps} from '../types';

/**
 * An image with configurable size and appearance.
 */
export interface ImageJSXProps extends ImageProps {}

declare const tagName = 's-image';

declare global {
  interface HTMLElementTagNameMap {
    [tagName]: ImageJSXProps & HTMLElement;
  }
}

declare module 'preact' {
  namespace createElement.JSX {
    interface IntrinsicElements {
      [tagName]: IntrinsicElementProps<ImageJSXProps>;
    }
  }
}
