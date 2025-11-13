import {
  createReactWrapper,
  BaseProps,
  TypedCustomEvent,
  Overwrite,
} from '@amzn/katal-wc-react-wrapper';

export const KatPopoverHide = createReactWrapper<
  KatPopoverHide.Element,
  KatPopoverHide.Props
>(
  'kat-popover-hide',
  'KatPopoverHide',
  {
  },
  {
  },
);

export namespace KatPopoverHide {
  /** The type of the underlying html element or custom element. */
  export type Element = import('../es/popover').KatPopoverHide;

  export interface _OwnProps {

  }

  export type Props = Overwrite<BaseProps<Element>, _OwnProps>;

}
