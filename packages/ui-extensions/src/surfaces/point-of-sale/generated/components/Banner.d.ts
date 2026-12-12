// Generated from the POS extension contracts. Do not edit.

/// <reference lib="DOM" />

import type {ComponentChildren, IntrinsicElementProps} from './shared.d.ts';
import type {BannerProps} from '../types';

/**
 * A banner that displays a message and may provide a primary action.
 */
export interface BannerJSXProps extends BannerProps {
  /**
   * The child elements to render within this component.
   */
  children?: ComponentChildren;
}

declare const tagName = 's-banner';

declare global {
  interface HTMLElementTagNameMap {
    [tagName]: Omit<BannerJSXProps, 'primaryAction'> & HTMLElement;
  }
}

declare module 'preact' {
  namespace createElement.JSX {
    interface IntrinsicElements {
      [tagName]: IntrinsicElementProps<Omit<BannerJSXProps, 'primaryAction'>>;
    }
  }
}
