// Generated from the POS extension contracts. Do not edit.

/// <reference lib="DOM" />

import type {IntrinsicElementProps} from './shared.d.ts';
import type {EmptyStateProps} from '../types';

/**
 * Displays an empty-state message with optional actions and supporting graphics.
 */
export interface EmptyStateJSXProps extends EmptyStateProps {}

declare const tagName = 's-empty-state';

declare global {
  interface HTMLElementTagNameMap {
    [tagName]: Omit<EmptyStateJSXProps, 'graphic' | 'primaryAction' | 'secondaryActions'> & HTMLElement;
  }
}

declare module 'preact' {
  namespace createElement.JSX {
    interface IntrinsicElements {
      [tagName]: IntrinsicElementProps<Omit<EmptyStateJSXProps, 'graphic' | 'primaryAction' | 'secondaryActions'>>;
    }
  }
}
