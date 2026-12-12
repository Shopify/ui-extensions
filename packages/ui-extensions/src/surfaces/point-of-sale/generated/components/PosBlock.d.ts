// Generated from the POS extension contracts. Do not edit.

/// <reference lib="DOM" />

import type {ComponentChildren, IntrinsicElementProps} from './shared.d.ts';
import type {PosBlockProps} from '../types';

/**
 * Displays content in a POS block container with optional heading.
 */
export interface PosBlockJSXProps extends PosBlockProps {
  /**
   * The child elements to render within this component.
   */
  children?: ComponentChildren;
}

declare const tagName = 's-pos-block';

declare global {
  interface HTMLElementTagNameMap {
    [tagName]: Omit<PosBlockJSXProps, 'secondaryActions'> & HTMLElement;
  }
}

declare module 'preact' {
  namespace createElement.JSX {
    interface IntrinsicElements {
      [tagName]: IntrinsicElementProps<Omit<PosBlockJSXProps, 'secondaryActions'>>;
    }
  }
}
