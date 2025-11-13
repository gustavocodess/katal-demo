import {
  createReactWrapper,
  BaseProps,
  TypedCustomEvent,
  Overwrite,
} from '@amzn/katal-wc-react-wrapper';

export const KatPageHeaderAlerts = createReactWrapper<
  KatPageHeaderAlerts.Element,
  KatPageHeaderAlerts.Props
>(
  'kat-page-header-alerts',
  'KatPageHeaderAlerts',
  {
  },
  {
  },
);

export namespace KatPageHeaderAlerts {
  /** The type of the underlying html element or custom element. */
  export type Element = import('../es/page-header').KatPageHeaderAlerts;

  export interface _OwnProps {

  }

  export type Props = Overwrite<BaseProps<Element>, _OwnProps>;

}
