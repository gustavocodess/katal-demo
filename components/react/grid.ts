import {
  createReactWrapper,
  BaseProps,
  TypedCustomEvent,
  Overwrite,
} from '@amzn/katal-wc-react-wrapper';

export const KatGrid = createReactWrapper<
  KatGrid.Element,
  KatGrid.Props
>(
  'kat-grid',
  'KatGrid',
  {
    'colsL': 'cols-l',
    'colsM': 'cols-m',
    'colsS': 'cols-s',
    'colsXl': 'cols-xl',
    'colsXxl': 'cols-xxl',
    'verticalList': 'vertical-list',
  },
  {
  },
);

export namespace KatGrid {
  /** The type of the underlying html element or custom element. */
  export type Element = import('../es/grid').KatGrid;

  export interface _OwnProps {
    /** Number of columns at L breakpoint. Default 3. */
    colsL?: number;
    /** Number of columns at M breakpoint. Default 2. */
    colsM?: number;
    /** Number of columns at S breakpoint. Default 1. */
    colsS?: number;
    /** Number of columns at XL breakpoint. Default 4. */
    colsXl?: number;
    /** Number of columns at XXL breakpoint. Default 6. */
    colsXxl?: number;
    /** Density of content in grid. */
    density?: Density;
    /** Styling of content in grid. */
    variant?: Variant;
    /** Display the grid as a vertical list */
    verticalList?: boolean;

  }

  export type Props = Overwrite<BaseProps<Element>, _OwnProps>;


  export type Density =
    /** Reduced padding between each grid-item. */
    | 'high'
    /** Default padding between each grid-item. - Default */
    | 'low';

  export type Variant =
    /** Card styling applied to grid item. */
    | 'card'
    /** No styling applied to grid item. - Default */
    | 'item';
}
