// Generated from the POS extension contracts. Do not edit.

/// <reference lib="DOM" />

import type {ComponentChildren, IntrinsicElementProps} from './shared.d.ts';
import type {TextProps} from '../types';

/**
 * Renders styled textual content.
 */
export interface TextJSXProps extends TextProps {
  /**
   * The child elements to render within this component.
   */
  children?: ComponentChildren;
}

declare const tagName = 's-text';

declare global {
  interface HTMLElementTagNameMap {
    [tagName]: TextJSXProps & HTMLElement;
  }
}

declare module 'preact' {
  namespace createElement.JSX {
    interface IntrinsicElements {
      [tagName]: IntrinsicElementProps<TextJSXProps>;
    }
  }
}
