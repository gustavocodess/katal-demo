import {
  createReactWrapper,
  BaseProps,
  TypedCustomEvent,
  Overwrite,
} from '@amzn/katal-wc-react-wrapper';

export const KatKpiBarItem = createReactWrapper<
  KatKpiBarItem.Element,
  KatKpiBarItem.Props
>(
  'kat-kpi-bar-item',
  'KatKpiBarItem',
  {
    'secondaryLabel': 'secondary-label',
    'showControlIcon': 'show-control-icon',
    'trendPolarity': 'trend-polarity',
  },
  {
    'onControlClick': 'controlClick',
  },
  [
    'error',
  ],
);

export namespace KatKpiBarItem {
  /** The type of the underlying html element or custom element. */
  export type Element = import('../es/kpi-bar').KatKpiBarItem;

  export interface _OwnProps {
    /** Error message */
    error?: React.ReactNode;
    /** Title text that will be displayed to the user. */
    label: string;
    /** The primary metric value to be displayed. */
    metric: string;
    /** Secondary details about the KPI to be displayed. */
    secondaryLabel?: string;
    /** Display a single control (icon button) to view additional info */
    showControlIcon?: boolean;
    /** The trend of a metric being displayed. Intended to be used with the `metric` property. */
    trend?: Trend;
    /** The polarity of the trend line. */
    trendPolarity?: TrendPolarity;

    onControlClick?: (e: ControlClickEvent) => void;
  }

  export type Props = Overwrite<BaseProps<Element>, _OwnProps>;

  export type ControlClickEvent = TypedCustomEvent<Element, any>;

  export type Trend =
    /** Decrease in the observed value. */
    | 'decrease'
    /** Increase in the observed value. */
    | 'increase'
    /** No data is available. */
    | 'missing'
    /** No variation in the observed value. */
    | 'neutral';

  export type TrendPolarity =
    /** The observed value has negative impact. */
    | 'negative'
    /** The observed value has no impact. */
    | 'neutral'
    /** The observed value has positive impact. */
    | 'positive';
}
