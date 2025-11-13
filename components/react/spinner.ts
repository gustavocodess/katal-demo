import {
  createReactWrapper,
  BaseProps,
  TypedCustomEvent,
  Overwrite,
} from '@amzn/katal-wc-react-wrapper';

export const KatSpinner = createReactWrapper<
  KatSpinner.Element,
  KatSpinner.Props
>(
  'kat-spinner',
  'KatSpinner',
  {
  },
  {
  },
);

export namespace KatSpinner {
  /** The type of the underlying html element or custom element. */
  export type Element = import('../es/spinner').KatSpinner;

  export interface _OwnProps {
    /** The size of the spinner to display. Defaults to large */
    size?: Size;
    /** The type of spinner to show */
    variant?: Variant;

  }

  export type Props = Overwrite<BaseProps<Element>, _OwnProps>;


  export type Size =
    /** A larger size spinner icon.  This is the default size */
    | 'large'
    /** A smaller size spinner icon */
    | 'small';

  export type Variant =
    /** The default spinner */
    | 'default'
    /** Inverted colors used for dark themes */
    | 'inverted';
}
