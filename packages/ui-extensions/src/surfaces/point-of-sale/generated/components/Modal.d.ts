// Generated from the POS extension contracts. Do not edit.

/// <reference lib="DOM" />

import type {ComponentChildren, IntrinsicElementProps} from './shared.d.ts';
import type {ModalProps} from '../types';

/**
 * A modal that displays content in an overlay with optional actions.
 */
export interface ModalJSXProps extends ModalProps {
  /**
   * The child elements to render within this component.
   */
  children?: ComponentChildren;
}

declare const tagName = 's-modal';

declare global {
  interface HTMLElementTagNameMap {
    [tagName]: Omit<ModalJSXProps, 'primaryAction' | 'secondaryActions'> & HTMLElement;
  }
}

declare module 'preact' {
  namespace createElement.JSX {
    interface IntrinsicElements {
      [tagName]: IntrinsicElementProps<Omit<ModalJSXProps, 'primaryAction' | 'secondaryActions'>>;
    }
  }
}
