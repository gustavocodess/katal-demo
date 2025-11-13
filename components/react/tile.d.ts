/// <reference types="react" />
import { BaseProps, TypedCustomEvent, Overwrite } from '@amzn/katal-wc-react-wrapper';
export declare const KatTile: import("react").ForwardRefExoticComponent<Omit<BaseProps<import("../es/tile").KatTile>, "onClick"> & KatTile._OwnProps & {
    children?: import("react").ReactNode;
} & import("react").RefAttributes<import("../es/tile").KatTile>>;
export declare namespace KatTile {
    /** The type of the underlying html element or custom element. */
    type Element = import('../es/tile').KatTile;
    interface _OwnProps {
        /** Image src url */
        image: string;
        /** Max height the image is allowed to be */
        imageHeight?: string;
        onClick?: (e: ClickEvent) => void;
        onSelected?: (e: SelectedEvent) => void;
    }
    type Props = Overwrite<BaseProps<Element>, _OwnProps>;
    type ClickEvent = TypedCustomEvent<Element, any>;
    type SelectedEvent = TypedCustomEvent<Element, any>;
}
