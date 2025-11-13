import {
  createReactWrapper,
  BaseProps,
  TypedCustomEvent,
  Overwrite,
} from '@amzn/katal-wc-react-wrapper';

export const KatPageHeaderUtilityLinks = createReactWrapper<
  KatPageHeaderUtilityLinks.Element,
  KatPageHeaderUtilityLinks.Props
>(
  'kat-page-header-utility-links',
  'KatPageHeaderUtilityLinks',
  {
  },
  {
  },
);

export namespace KatPageHeaderUtilityLinks {
  /** The type of the underlying html element or custom element. */
  export type Element = import('../es/page-header').KatPageHeaderUtilityLinks;

  export interface _OwnProps {

  }

  export type Props = Overwrite<BaseProps<Element>, _OwnProps>;

}
