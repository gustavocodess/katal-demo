/// <reference types="react" />
import { BaseProps, Overwrite } from '@amzn/katal-wc-react-wrapper';
export declare const KatActivityListItem: import("react").ForwardRefExoticComponent<Omit<BaseProps<import("../es/activity-list").KatActivityListItem>, never> & KatActivityListItem._OwnProps & {
    children?: import("react").ReactNode;
} & import("react").RefAttributes<import("../es/activity-list").KatActivityListItem>>;
export declare namespace KatActivityListItem {
    /** The type of the underlying html element or custom element. */
    type Element = import('../es/activity-list').KatActivityListItem;
    interface _OwnProps {
        /** The header content of the list-item. */
        header: string;
        /** A string for displaying the timestamp of the card such as "Last updated: HH:MM:SS" or "Last updated 3 seconds ago" */
        timestamp: string;
    }
    type Props = Overwrite<BaseProps<Element>, _OwnProps>;
}
