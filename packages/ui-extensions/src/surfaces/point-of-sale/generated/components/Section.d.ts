// Generated from the POS extension contracts. Do not edit.

/// <reference lib="DOM" />

import type {ComponentChildren, IntrinsicElementProps} from './shared.d.ts';
import type {SectionProps} from '../types';

/**
 * Groups related content into a titled section.
 */
export interface SectionJSXProps extends SectionProps {
  /**
   * The child elements to render within this component.
   */
  children?: ComponentChildren;
}

declare const tagName = 's-section';

declare global {
  interface HTMLElementTagNameMap {
    [tagName]: Omit<SectionJSXProps, 'secondaryActions'> & HTMLElement;
  }
}

declare module 'preact' {
  namespace createElement.JSX {
    interface IntrinsicElements {
      [tagName]: IntrinsicElementProps<Omit<SectionJSXProps, 'secondaryActions'>>;
    }
  }
}
