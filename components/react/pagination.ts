import {
  createReactWrapper,
  BaseProps,
  TypedCustomEvent,
  Overwrite,
} from '@amzn/katal-wc-react-wrapper';

export const KatPagination = createReactWrapper<
  KatPagination.Element,
  KatPagination.Props
>(
  'kat-pagination',
  'KatPagination',
  {
    'itemsPerPage': 'items-per-page',
    'itemsPerPageOptions': 'items-per-page-options',
    'openEnded': 'open-ended',
    'totalItems': 'total-items',
  },
  {
    'onChange': 'change',
    'onItemsPerPageChange': 'items-per-page-change',
    'onPageChanged': 'page-changed',
  },
);

export namespace KatPagination {
  /** The type of the underlying html element or custom element. */
  export type Element = import('../es/pagination').KatPagination;

  export interface _OwnProps {
    /** The number of items that will be displayed on a single page. Used to calculate total pages. Defaults to 10. */
    itemsPerPage?: number;
    /** Defines the options available to change itemsPerPage to. Only used when variant is 'footer'. Defaults to [10, 25, 50]. */
    itemsPerPageOptions?: any;
    /** Currently active locale, used to localize labels. */
    locale?: string;
    /** When set, adds an ellipsis after the last page. Used for data sets with an indeterminate number of pages. */
    openEnded?: boolean;
    /** The currently selected page. */
    page: number;
    /** The total number of items available for pagination. */
    totalItems: number;
    /** The display mode of the pagination. Defaults to 'base'. */
    variant?: Variant;

    onChange?: (e: ChangeEvent) => void;
    onItemsPerPageChange?: (e: ItemsPerPageChangeEvent) => void;
    onPageChanged?: (e: PageChangedEvent) => void;
  }

  export type Props = Overwrite<BaseProps<Element>, _OwnProps>;

  export type ChangeEvent = TypedCustomEvent<Element, { page: number; }>;
  export type ItemsPerPageChangeEvent = TypedCustomEvent<Element, { value: number; }>;
  export type PageChangedEvent = TypedCustomEvent<Element, { page: number; }>;

  export type Variant =
    /** A single pagination nav is displayed */
    | 'base'
    /** a\A "current items" info span and an "items per page" selector are displayed as well. */
    | 'footer';
}
