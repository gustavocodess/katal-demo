import {
  createReactWrapper,
  BaseProps,
  TypedCustomEvent,
  Overwrite,
} from '@amzn/katal-wc-react-wrapper';

export const KatPageHeader = createReactWrapper<
  KatPageHeader.Element,
  KatPageHeader.Props
>(
  'kat-page-header',
  'KatPageHeader',
  {
  },
  {
  },
);

export namespace KatPageHeader {
  /** The type of the underlying html element or custom element. */
  export type Element = import('../es/page-header').KatPageHeader;

  export interface _OwnProps {
    /** Header that will be displayed. */
    header?: string;
    /** Header that will be displayed. */
    subheader?: string;

  }

  export type Props = Overwrite<BaseProps<Element>, _OwnProps>;

}
