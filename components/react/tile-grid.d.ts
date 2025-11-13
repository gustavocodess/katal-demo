/// <reference types="react" />
import { BaseProps, Overwrite } from '@amzn/katal-wc-react-wrapper';
export declare const KatTileGrid: import("react").ForwardRefExoticComponent<Omit<BaseProps<import("../es/tile-grid").KatTileGrid>, never> & KatTileGrid._OwnProps & {
    children?: import("react").ReactNode;
} & import("react").RefAttributes<import("../es/tile-grid").KatTileGrid>>;
export declare namespace KatTileGrid {
    /** The type of the underlying html element or custom element. */
    type Element = import('../es/tile-grid').KatTileGrid;
    interface _OwnProps {
        /** This is the text that will be displayed to the user */
        gridWidth: string;
    }
    type Props = Overwrite<BaseProps<Element>, _OwnProps>;
}
