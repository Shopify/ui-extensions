// Generated from the POS extension contracts. Do not edit.

/// <reference lib="DOM" />

import type {ComponentChildren, IntrinsicElementProps} from './shared.d.ts';
import type {ChoiceListProps} from '../types';

/**
 * Groups one or more selectable choices.
 */
export interface ChoiceListJSXProps extends ChoiceListProps {
  /**
   * The child elements to render within this component.
   */
  children?: ComponentChildren;
}

declare const tagName = 's-choice-list';

declare global {
  interface HTMLElementTagNameMap {
    [tagName]: ChoiceListJSXProps & HTMLElement;
  }
}

declare module 'preact' {
  namespace createElement.JSX {
    interface IntrinsicElements {
      [tagName]: IntrinsicElementProps<ChoiceListJSXProps>;
    }
  }
}
