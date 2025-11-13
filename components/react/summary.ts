import {
  createReactWrapper,
  BaseProps,
  TypedCustomEvent,
  Overwrite,
} from '@amzn/katal-wc-react-wrapper';

export const KatSummary = createReactWrapper<
  KatSummary.Element,
  KatSummary.Props
>(
  'kat-summary',
  'KatSummary',
  {
  },
  {
  },
  [
    'actions',
  ],
);

export namespace KatSummary {
  /** The type of the underlying html element or custom element. */
  export type Element = import('../es/summary').KatSummary;

  export interface _OwnProps {
    /** Optional actions for the summary. */
    actions?: React.ReactNode;
    /** Header that will be displayed. */
    header?: string;
    /** Subheader that will be displayed. */
    subheader?: string;

  }

  export type Props = Overwrite<BaseProps<Element>, _OwnProps>;

}
