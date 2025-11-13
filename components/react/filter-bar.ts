import {
  createReactWrapper,
  BaseProps,
  TypedCustomEvent,
  Overwrite,
} from '@amzn/katal-wc-react-wrapper';

export const KatFilterBar = createReactWrapper<
  KatFilterBar.Element,
  KatFilterBar.Props
>(
  'kat-filter-bar',
  'KatFilterBar',
  {
    'katFilterBarAction': 'KatFilterBarAction',
    'showActionApply': 'show-action-apply',
    'showActionClear': 'show-action-clear',
    'showActionFilters': 'show-action-filters',
    'showActionSearch': 'show-action-search',
    'showActionSettings': 'show-action-settings',
    'showActionSort': 'show-action-sort',
  },
  {
    'onAction': 'action',
  },
);

export namespace KatFilterBar {
  /** The type of the underlying html element or custom element. */
  export type Element = import('../es/filter-bar').KatFilterBar;

  export interface _OwnProps {
    /** @hidden */
    katFilterBarAction?: KatFilterBarAction;
    /** Locale to identify the language used in fixed labels. Use this property/attribute to override the automatic language detection. */
    locale?: string;
    /** Enables the Apply action */
    showActionApply?: boolean;
    /** Enables the Clear action */
    showActionClear?: boolean;
    /** Enables the Filters action */
    showActionFilters?: boolean;
    /** Enables the search button */
    showActionSearch?: boolean;
    /** Enables the Settings action */
    showActionSettings?: boolean;
    /** Enables the Sort action */
    showActionSort?: boolean;

    onAction?: (e: ActionEvent) => void;
  }

  export type Props = Overwrite<BaseProps<Element>, _OwnProps>;

  export type ActionEvent = TypedCustomEvent<Element, { name: KatFilterBarAction; }>;

  export type KatFilterBarAction =
    /** Apply action. */
    | 'apply'
    /** Clear action. */
    | 'clear'
    /** Filters action. */
    | 'filters'
    /** Search action. */
    | 'search'
    /** Settings action. */
    | 'settings';
}
