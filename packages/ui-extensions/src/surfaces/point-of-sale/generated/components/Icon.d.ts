// Generated from the POS extension contracts. Do not edit.

/// <reference lib="DOM" />

import type {IntrinsicElementProps} from './shared.d.ts';
import type {IconProps} from '../types';

/**
 * An icon that displays a supported POS icon.
 */
export interface IconJSXProps extends IconProps {}

declare const tagName = 's-icon';

declare global {
  interface HTMLElementTagNameMap {
    [tagName]: IconJSXProps & HTMLElement;
  }
}

declare module 'preact' {
  namespace createElement.JSX {
    interface IntrinsicElements {
      [tagName]: IntrinsicElementProps<IconJSXProps>;
    }
  }
}
