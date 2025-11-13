/// <reference types="react" />
import { BaseProps, Overwrite } from '@amzn/katal-wc-react-wrapper';
export declare const KatSelectionListItem: import("react").ForwardRefExoticComponent<Omit<BaseProps<import("../es/selection-list").KatSelectionListItem>, never> & KatSelectionListItem._OwnProps & {
    children?: import("react").ReactNode;
} & import("react").RefAttributes<import("../es/selection-list").KatSelectionListItem>>;
export declare namespace KatSelectionListItem {
    /** The type of the underlying html element or custom element. */
    type Element = import('../es/selection-list').KatSelectionListItem;
    interface _OwnProps {
        /** Text to appear within the default slot. Is overridden if slot content exists. */
        name?: string;
        /** Role attribute. */
        role?: string;
        /** Whether the list item is selected */
        selected?: boolean;
        /** Associated value. Used by parent selection list when selected */
        value?: string;
    }
    type Props = Overwrite<BaseProps<Element>, _OwnProps>;
}
