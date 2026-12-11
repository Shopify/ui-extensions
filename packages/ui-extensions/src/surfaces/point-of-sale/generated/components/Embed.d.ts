// Generated from the POS extension contracts. Do not edit.

/// <reference lib="DOM" />

import type {IntrinsicElementProps} from './shared.d.ts';
import type {EmbedProps} from '../types';

/**
 * An embedded preview of a supported file.
 */
export interface EmbedJSXProps extends EmbedProps {}

declare const tagName = 's-embed';

declare global {
  interface HTMLElementTagNameMap {
    [tagName]: EmbedJSXProps & HTMLElement;
  }
}

declare module 'preact' {
  namespace createElement.JSX {
    interface IntrinsicElements {
      [tagName]: IntrinsicElementProps<EmbedJSXProps>;
    }
  }
}
