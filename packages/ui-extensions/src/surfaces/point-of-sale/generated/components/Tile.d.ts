// Generated from the POS extension contracts. Do not edit.

/// <reference lib="DOM" />

import type {IntrinsicElementProps} from './shared.d.ts';
import type {TileProps} from '../types';

/**
 * A home screen tile that provides a shortcut to an extension workflow.
 */
export interface TileJSXProps extends TileProps {}

declare const tagName = 's-tile';

declare global {
  interface HTMLElementTagNameMap {
    [tagName]: TileJSXProps & HTMLElement;
  }
}

declare module 'preact' {
  namespace createElement.JSX {
    interface IntrinsicElements {
      [tagName]: IntrinsicElementProps<TileJSXProps>;
    }
  }
}
