import {
  createReactWrapper,
  BaseProps,
  TypedCustomEvent,
  Overwrite,
} from '@amzn/katal-wc-react-wrapper';

export const KatProgressbar = createReactWrapper<
  KatProgressbar.Element,
  KatProgressbar.Props
>(
  'kat-progressbar',
  'KatProgressbar',
  {
  },
  {
  },
);

export namespace KatProgressbar {
  /** The type of the underlying html element or custom element. */
  export type Element = import('../es/progressbar').KatProgressbar;

  export interface _OwnProps {
    /** The text to display in the progress bar. If attribute is missing the current value will be displayed. */
    label?: string;
    /** The percentage complete of the operation. Accepts 0-100. */
    value?: string | number;
    /** The mode for the bar - Primary is default */
    variant?: Variant;

  }

  export type Props = Overwrite<BaseProps<Element>, _OwnProps>;


  export type Variant =
    /** Primary - Default */
    | 'primary'
    /** Secondary */
    | 'secondary';
}
