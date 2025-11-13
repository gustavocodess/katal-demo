/// <reference types="react" />
import { BaseProps, TypedCustomEvent, Overwrite } from '@amzn/katal-wc-react-wrapper';
export declare const KatSelectionList: import("react").ForwardRefExoticComponent<Omit<BaseProps<import("../es/selection-list").KatSelectionList>, "title"> & KatSelectionList._OwnProps & {
    children?: import("react").ReactNode;
} & import("react").RefAttributes<import("../es/selection-list").KatSelectionList>>;
export declare namespace KatSelectionList {
    /** The type of the underlying html element or custom element. */
    type Element = import('../es/selection-list').KatSelectionList;
    interface _OwnProps {
        /** An array of list item objects to be displayed. Items must be objects with name and value properties, e.g.: { name: "name", value: "value"}. Attribute: requires stringified JSON Property: requires an array */
        items?: any;
        /** Role attribute. */
        role?: string;
        /** Value of currently-selected list item */
        selected?: string;
        /** The text to display for the selection list */
        title?: React.ReactNode;
        onChange?: (e: ChangeEvent) => void;
    }
    type Props = Overwrite<BaseProps<Element>, _OwnProps>;
    type ChangeEvent = TypedCustomEvent<Element, {
        selected: string;
    }>;
}
