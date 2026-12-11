// Generated from the POS extension contracts. Do not edit.

/// <reference lib="DOM" />

import type {ComponentChildren, IntrinsicElementProps} from './shared.d.ts';
import type {ButtonProps, ResolutionButtonProps} from '../types';

/**
 * An interactive button that performs an action when activated.
 *
 * An interactive button for a validation resolution target, without the `primary` variant.
 */
export type ButtonJSXProps = (ButtonProps | ResolutionButtonProps) & {
  /**
   * The child elements to render within this component.
   */
  children?: ComponentChildren;
};

declare const tagName = 's-button';

declare global {
  interface HTMLElementTagNameMap {
    [tagName]: ButtonJSXProps & HTMLElement;
  }
}

declare module 'preact' {
  namespace createElement.JSX {
    interface IntrinsicElements {
      [tagName]: IntrinsicElementProps<ButtonJSXProps>;
    }
  }
}
