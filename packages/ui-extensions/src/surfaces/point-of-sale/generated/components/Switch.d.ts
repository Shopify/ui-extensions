// Generated from the POS extension contracts. Do not edit.

/// <reference lib="DOM" />

import type {IntrinsicElementProps} from './shared.d.ts';
import type {SwitchProps} from '../types';

/**
 * Allows merchants to toggle a setting on or off.
 */
export interface SwitchJSXProps extends SwitchProps {}

declare const tagName = 's-switch';

declare global {
  interface HTMLElementTagNameMap {
    [tagName]: SwitchJSXProps & HTMLElement;
  }
}

declare module 'preact' {
  namespace createElement.JSX {
    interface IntrinsicElements {
      [tagName]: IntrinsicElementProps<SwitchJSXProps>;
    }
  }
}
