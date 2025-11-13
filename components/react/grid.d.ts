/// <reference types="react" />
import { BaseProps, Overwrite } from '@amzn/katal-wc-react-wrapper';
export declare const KatGrid: import("react").ForwardRefExoticComponent<Omit<BaseProps<import("../es/grid").KatGrid>, never> & KatGrid._OwnProps & {
    children?: import("react").ReactNode;
} & import("react").RefAttributes<import("../es/grid").KatGrid>>;
export declare namespace KatGrid {
    /** The type of the underlying html element or custom element. */
    type Element = import('../es/grid').KatGrid;
    interface _OwnProps {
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
    type Props = Overwrite<BaseProps<Element>, _OwnProps>;
    type Density = 
    /** Reduced padding between each grid-item. */
    'high'
    /** Default padding between each grid-item. - Default */
     | 'low';
    type Variant = 
    /** Card styling applied to grid item. */
    'card'
    /** No styling applied to grid item. - Default */
     | 'item';
}
