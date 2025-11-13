import {
  createReactWrapper,
  BaseProps,
  TypedCustomEvent,
  Overwrite,
} from '@amzn/katal-wc-react-wrapper';

export const KatSectionHeader = createReactWrapper<
  KatSectionHeader.Element,
  KatSectionHeader.Props
>(
  'kat-section-header',
  'KatSectionHeader',
  {
    'actionIcon': 'action-icon',
    'actionLabel': 'action-label',
    'statusType': 'status-type',
  },
  {
    'onAction': 'action',
    'onCollapse': 'collapse',
    'onExpand': 'expand',
  },
);

export namespace KatSectionHeader {
  /** The type of the underlying html element or custom element. */
  export type Element = import('../es/section-header').KatSectionHeader;

  export interface _OwnProps {
    /** Icon to use for the action-button.  See `kat-icon` for all options. */
    actionIcon?: string;
    /** Label to use for the action-button. Reduces to `action-icon` at smaller breakpoints if provided. */
    actionLabel?: string;
    /** Whether the content provided is expanded.  Default is true when expandable is true. */
    collapsed?: boolean;
    /** Whether the section is able to be expanded.  Default is false. */
    expandable?: boolean;
    /** Header that will be displayed. */
    header?: string;
    /** Locale to identify the language used in fixed labels. Use this property/attribute to override the automatic language detection. */
    locale?: string;
    /** Status that will be displayed. */
    status?: string;
    /** Status type used when `status` is set.  Default is `default`. */
    statusType?: StatusType;

    onAction?: (e: ActionEvent) => void;
    onCollapse?: (e: CollapseEvent) => void;
    onExpand?: (e: ExpandEvent) => void;
  }

  export type Props = Overwrite<BaseProps<Element>, _OwnProps>;

  export type ActionEvent = TypedCustomEvent<Element, any>;
  export type CollapseEvent = TypedCustomEvent<Element, any>;
  export type ExpandEvent = TypedCustomEvent<Element, any>;

  export type StatusType =
    /** Items with problems or that have been removed */
    | 'danger'
    /** Used for a generic status or state */
    | 'default'
    /** Items that are informational */
    | 'info'
    /** Items that have positive meaning */
    | 'success'
    /** Tag-style badges are used when displaying neutral values or messaging. */
    | 'tag'
    /** Items that have negative meaning */
    | 'warning';
}
