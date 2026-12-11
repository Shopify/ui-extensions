// Generated from the POS extension contracts. Do not edit.

/// <reference lib="DOM" />

import type {ComponentChildren, IntrinsicElementProps} from './shared.d.ts';
import type {HeadingProps} from '../types';

/**
 * Displays heading text for grouping and hierarchy.
 */
export interface HeadingJSXProps extends HeadingProps {
  /**
   * The child elements to render within this component.
   */
  children?: ComponentChildren;
}

declare const tagName = 's-heading';

declare global {
  interface HTMLElementTagNameMap {
    [tagName]: HeadingJSXProps & HTMLElement;
  }
}

declare module 'preact' {
  namespace createElement.JSX {
    interface IntrinsicElements {
      [tagName]: IntrinsicElementProps<HeadingJSXProps>;
    }
  }
}
