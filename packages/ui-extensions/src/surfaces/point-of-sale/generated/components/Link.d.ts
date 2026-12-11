// Generated from the POS extension contracts. Do not edit.

/// <reference lib="DOM" />

import type {ComponentChildren, IntrinsicElementProps} from './shared.d.ts';
import type {LinkProps} from '../types';

/**
 * A link that navigates to a URL when activated.
 */
export interface LinkJSXProps extends LinkProps {
  /**
   * The child elements to render within this component.
   */
  children?: ComponentChildren;
}

declare const tagName = 's-link';

declare global {
  interface HTMLElementTagNameMap {
    [tagName]: LinkJSXProps & HTMLElement;
  }
}

declare module 'preact' {
  namespace createElement.JSX {
    interface IntrinsicElements {
      [tagName]: IntrinsicElementProps<LinkJSXProps>;
    }
  }
}
