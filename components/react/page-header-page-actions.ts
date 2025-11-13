import {
  createReactWrapper,
  BaseProps,
  TypedCustomEvent,
  Overwrite,
} from '@amzn/katal-wc-react-wrapper';

export const KatPageHeaderPageActions = createReactWrapper<
  KatPageHeaderPageActions.Element,
  KatPageHeaderPageActions.Props
>(
  'kat-page-header-page-actions',
  'KatPageHeaderPageActions',
  {
  },
  {
  },
);

export namespace KatPageHeaderPageActions {
  /** The type of the underlying html element or custom element. */
  export type Element = import('../es/page-header').KatPageHeaderPageActions;

  export interface _OwnProps {

  }

  export type Props = Overwrite<BaseProps<Element>, _OwnProps>;

}
