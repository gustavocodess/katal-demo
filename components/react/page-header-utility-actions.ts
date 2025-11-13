import {
  createReactWrapper,
  BaseProps,
  TypedCustomEvent,
  Overwrite,
} from '@amzn/katal-wc-react-wrapper';

export const KatPageHeaderUtilityActions = createReactWrapper<
  KatPageHeaderUtilityActions.Element,
  KatPageHeaderUtilityActions.Props
>(
  'kat-page-header-utility-actions',
  'KatPageHeaderUtilityActions',
  {
  },
  {
  },
);

export namespace KatPageHeaderUtilityActions {
  /** The type of the underlying html element or custom element. */
  export type Element = import('../es/page-header').KatPageHeaderUtilityActions;

  export interface _OwnProps {

  }

  export type Props = Overwrite<BaseProps<Element>, _OwnProps>;

}
