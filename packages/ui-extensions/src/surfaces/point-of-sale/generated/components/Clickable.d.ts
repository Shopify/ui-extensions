// Generated from the POS extension contracts. Do not edit.

/// <reference lib="DOM" />

import type {ComponentChildren, IntrinsicElementProps} from './shared.d.ts';
import type {ClickableProps} from '../types';

/**
 * An interactive element that can be activated.
 */
export interface ClickableJSXProps extends ClickableProps {
  /**
   * The child elements to render within this component.
   */
  children?: ComponentChildren;
}

declare const tagName = 's-clickable';

declare global {
  interface HTMLElementTagNameMap {
    [tagName]: ClickableJSXProps & HTMLElement;
  }
}

declare module 'preact' {
  namespace createElement.JSX {
    interface IntrinsicElements {
      [tagName]: IntrinsicElementProps<ClickableJSXProps>;
    }
  }
}
