// Generated from the POS extension contracts. Do not edit.

/// <reference lib="DOM" />

import type {ComponentChildren, IntrinsicElementProps} from './shared.d.ts';
import type {PageProps} from '../types';

/**
 * Provides the top-level page layout for extension content.
 */
export interface PageJSXProps extends PageProps {
  /**
   * The child elements to render within this component.
   */
  children?: ComponentChildren;
}

declare const tagName = 's-page';

declare global {
  interface HTMLElementTagNameMap {
    [tagName]: Omit<PageJSXProps, 'aside' | 'secondaryActions'> & HTMLElement;
  }
}

declare module 'preact' {
  namespace createElement.JSX {
    interface IntrinsicElements {
      [tagName]: IntrinsicElementProps<Omit<PageJSXProps, 'aside' | 'secondaryActions'>>;
    }
  }
}
