// Generated from the POS extension contracts. Do not edit.

/// <reference lib="DOM" />

import type {ComponentChildren, IntrinsicElementProps} from './shared.d.ts';
import type {ChoiceProps} from '../types';

/**
 * Represents a selectable option within a choice list.
 */
export interface ChoiceJSXProps extends ChoiceProps {
  /**
   * The child elements to render within this component.
   */
  children?: ComponentChildren;
}

declare const tagName = 's-choice';

declare global {
  interface HTMLElementTagNameMap {
    [tagName]: ChoiceJSXProps & HTMLElement;
  }
}

declare module 'preact' {
  namespace createElement.JSX {
    interface IntrinsicElements {
      [tagName]: IntrinsicElementProps<ChoiceJSXProps>;
    }
  }
}
