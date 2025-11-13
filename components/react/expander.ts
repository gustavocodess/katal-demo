import {
  createReactWrapper,
  BaseProps,
  TypedCustomEvent,
  Overwrite,
} from '@amzn/katal-wc-react-wrapper';

export const KatExpander = createReactWrapper<
  KatExpander.Element,
  KatExpander.Props
>(
  'kat-expander',
  'KatExpander',
  {
    'badgeLabel': 'badge-label',
    'badgeType': 'badge-type',
  },
  {
    'onCollapse': 'collapse',
    'onExpand': 'expand',
  },
  [
    'label',
    'badge',
    'toggle',
  ],
);

export namespace KatExpander {
  /** The type of the underlying html element or custom element. */
  export type Element = import('../es/expander').KatExpander;

  export interface _OwnProps {
    /** Contents will be used as the header badge. */
    badge?: React.ReactNode;
    /** Text to display in an optional badge */
    badgeLabel?: string;
    /** The type of badge to display to the user */
    badgeType?: BadgeType;
    /** Determines if the content should be displayed */
    expanded?: boolean;
    /** Heading displayed for the expander */
    label?: React.ReactNode;
    /** Contents will be used as the toggle indicator. */
    toggle?: React.ReactNode;

    onCollapse?: (e: CollapseEvent) => void;
    onExpand?: (e: ExpandEvent) => void;
  }

  export type Props = Overwrite<BaseProps<Element>, _OwnProps>;

  export type CollapseEvent = TypedCustomEvent<Element, any>;
  export type ExpandEvent = TypedCustomEvent<Element, any>;

  export type BadgeType =
    /** Used for a generic status or state */
    | 'default'
    /** Items that are actionable */
    | 'info'
    /** Items that have positive meaning */
    | 'success'
    /** Items with problems or that have been removed */
    | 'warning';
}
