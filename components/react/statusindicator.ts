import {
  createReactWrapper,
  BaseProps,
  TypedCustomEvent,
  Overwrite,
} from '@amzn/katal-wc-react-wrapper';

export const KatStatusindicator = createReactWrapper<
  KatStatusindicator.Element,
  KatStatusindicator.Props
>(
  'kat-statusindicator',
  'KatStatusindicator',
  {
    'katAriaLabel': 'kat-aria-label',
  },
  {
  },
);

export namespace KatStatusindicator {
  /** The type of the underlying html element or custom element. */
  export type Element = import('../es/statusindicator').KatStatusindicator;

  export interface _OwnProps {
    /** The label used for screen readers. If omitted, the `label` will be used. */
    katAriaLabel?: string;
    /** The text that will be displayed to the user. */
    label: string;
    /** The type of indicator to display to the user. */
    variant?: Variant;

  }

  export type Props = Overwrite<BaseProps<Element>, _OwnProps>;


  export type Variant =
    /** alert */
    | 'alert'
    /** error */
    | 'error'
    /** information */
    | 'information'
    /** loading */
    | 'loading'
    /** pending */
    | 'pending'
    /** success */
    | 'success';
}
