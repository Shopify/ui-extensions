// Generated from the POS extension contracts. Do not edit.

/// <reference lib="DOM" />

import type {ComponentChildren, IntrinsicElementProps} from './shared.d.ts';
import type {StackProps} from '../types';

/**
 * Arranges children in a horizontal or vertical stack.
 */
export interface StackJSXProps extends StackProps {
  /**
   * The child elements to render within this component.
   */
  children?: ComponentChildren;
}

declare const tagName = 's-stack';

declare global {
  interface HTMLElementTagNameMap {
    [tagName]: StackJSXProps & HTMLElement;
  }
}

declare module 'preact' {
  namespace createElement.JSX {
    interface IntrinsicElements {
      [tagName]: IntrinsicElementProps<StackJSXProps>;
    }
  }
}
