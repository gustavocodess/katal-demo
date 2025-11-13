import {
  createReactWrapper,
  BaseProps,
  TypedCustomEvent,
  Overwrite,
} from '@amzn/katal-wc-react-wrapper';

export const KatAccordionItem = createReactWrapper<
  KatAccordionItem.Element,
  KatAccordionItem.Props
>(
  'kat-accordion-item',
  'KatAccordionItem',
  {
    'badgeLabel': 'badge-label',
    'badgeType': 'badge-type',
    'remainsExpanded': 'remains-expanded',
  },
  {
    'onCollapse': 'collapse',
    'onExpand': 'expand',
  },
  [
    'label',
    'badge',
  ],
);

export namespace KatAccordionItem {
  /** The type of the underlying html element or custom element. */
  export type Element = import('../es/accordion').KatAccordionItem;

  export interface _OwnProps {
    /** Contents will be used as the header badge. */
    badge?: React.ReactNode;
    /** Text to display in an optional badge */
    badgeLabel?: string;
    /** The type of badge to display to the user */
    badgeType?: BadgeType;
    /** Determines if the content should be displayed */
    expanded?: boolean;
    /** Heading displayed for the accordion item */
    label?: React.ReactNode;
    /** Determines if the content should be remain expanded within an accordion when it's siblings are expanded. */
    remainsExpanded?: boolean;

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
