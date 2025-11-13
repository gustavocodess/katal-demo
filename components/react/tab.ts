import {
  createReactWrapper,
  BaseProps,
  TypedCustomEvent,
  Overwrite,
} from '@amzn/katal-wc-react-wrapper';

export const KatTab = createReactWrapper<
  KatTab.Element,
  KatTab.Props
>(
  'kat-tab',
  'KatTab',
  {
    'overflowTabSelected': 'overflow-tab-selected',
    'secondaryLabel': 'secondary-label',
    'tabId': 'tab-id',
    'trendPolarity': 'trend-polarity',
  },
  {
  },
  [
    'label',
    'status',
  ],
);

export namespace KatTab {
  /** The type of the underlying html element or custom element. */
  export type Element = import('../es/tabs').KatTab;

  export interface _OwnProps {
    /** The contents of the tab's label. */
    label?: React.ReactNode;
    /** The name of a metric to be displayed in the tab contents. An important summary of the information underneath the tab. */
    metric?: string;
    /** A read-only attribute, whether this tab is selected. To programmatically set the selected tab, use the parent kat-tabs' `selected` property instead. */
    overflowTabSelected?: boolean;
    /** A secondary label for additional context. */
    secondaryLabel?: string;
    /** A read-only attribute, whether this tab is selected. To programmatically set the selected tab, use the parent kat-tabs' `selected` property instead. */
    selected?: boolean;
    /** An additional label to mark a tab with special significance. Multiple statuses can be applied through the `status` slot. */
    status?: React.ReactNode;
    /** The ID of the tab. Should be unique among the set of tabs. The `selected` attribute of the parent `kat-tabs` element will update to this value when this tab is selected. */
    tabId: string;
    /** The trend of a metric being displayed. Intended to be used with the `metric` property. */
    trend?: Trend;
    /** The polarity of the trend line. */
    trendPolarity?: TrendPolarity;

  }

  export type Props = Overwrite<BaseProps<Element>, _OwnProps>;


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
