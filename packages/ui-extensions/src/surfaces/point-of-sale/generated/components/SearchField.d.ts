// Generated from the POS extension contracts. Do not edit.

/// <reference lib="DOM" />

import type {IntrinsicElementProps} from './shared.d.ts';
import type {SearchFieldProps} from '../types';

/**
 * Collects search queries for filtering and lookup workflows.
 */
export interface SearchFieldJSXProps extends SearchFieldProps {}

declare const tagName = 's-search-field';

declare global {
  interface HTMLElementTagNameMap {
    [tagName]: SearchFieldJSXProps & HTMLElement;
  }
}

declare module 'preact' {
  namespace createElement.JSX {
    interface IntrinsicElements {
      [tagName]: IntrinsicElementProps<SearchFieldJSXProps>;
    }
  }
}
