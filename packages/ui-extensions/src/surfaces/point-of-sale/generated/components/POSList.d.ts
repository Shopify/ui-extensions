// Generated from the POS extension contracts. Do not edit.

/// <reference lib="DOM" />

import type {IntrinsicElementProps} from './shared.d.ts';
import type {POSListProps} from '../types';

/**
 * Displays a virtualized list of rows rendered from plain data and item templates compiled with `posListTemplate`.
 */
export interface POSListJSXProps extends POSListProps {}

declare const tagName = 's-pos-list';

declare global {
  interface HTMLElementTagNameMap {
    [tagName]: Omit<POSListJSXProps, 'header'> & HTMLElement;
  }
}

declare module 'preact' {
  namespace createElement.JSX {
    interface IntrinsicElements {
      [tagName]: IntrinsicElementProps<Omit<POSListJSXProps, 'header'>>;
    }
  }
}
