import {
  createReactWrapper,
  BaseProps,
  TypedCustomEvent,
  Overwrite,
} from '@amzn/katal-wc-react-wrapper';

export const KatKpiBar = createReactWrapper<
  KatKpiBar.Element,
  KatKpiBar.Props
>(
  'kat-kpi-bar',
  'KatKpiBar',
  {
  },
  {
  },
  [
    'kpi-bar-utility-actions',
  ],
);

export namespace KatKpiBar {
  /** The type of the underlying html element or custom element. */
  export type Element = import('../es/kpi-bar').KatKpiBar;

  export interface _OwnProps {
    /** Header for KPI bar. */
    header?: string;
    /** Utility section for KPI filters actions */
    kpiBarUtilityActions?: React.ReactNode;
    /** Sub header for KPI bar. */
    subheader?: string;

  }

  export type Props = Overwrite<BaseProps<Element>, _OwnProps>;

}
