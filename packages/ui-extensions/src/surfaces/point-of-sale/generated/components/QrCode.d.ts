// Generated from the POS extension contracts. Do not edit.

/// <reference lib="DOM" />

import type {IntrinsicElementProps} from './shared.d.ts';
import type {QrCodeProps} from '../types';

/**
 * A QR code generated from the provided content.
 */
export interface QrCodeJSXProps extends QrCodeProps {}

declare const tagName = 's-qr-code';

declare global {
  interface HTMLElementTagNameMap {
    [tagName]: QrCodeJSXProps & HTMLElement;
  }
}

declare module 'preact' {
  namespace createElement.JSX {
    interface IntrinsicElements {
      [tagName]: IntrinsicElementProps<QrCodeJSXProps>;
    }
  }
}
