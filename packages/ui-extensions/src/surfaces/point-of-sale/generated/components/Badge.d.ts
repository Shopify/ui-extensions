// Generated from the POS extension contracts. Do not edit.

/// <reference lib="DOM" />

import type {ComponentChildren, IntrinsicElementProps} from './shared.d.ts';
import type {BadgeProps} from '../types';

/**
 * A badge that displays a short status indicator.
 */
export interface BadgeJSXProps extends BadgeProps {
  /**
   * The child elements to render within this component.
   */
  children?: ComponentChildren;
}

declare const tagName = 's-badge';

declare global {
  interface HTMLElementTagNameMap {
    [tagName]: BadgeJSXProps & HTMLElement;
  }
}

declare module 'preact' {
  namespace createElement.JSX {
    interface IntrinsicElements {
      [tagName]: IntrinsicElementProps<BadgeJSXProps>;
    }
  }
}
