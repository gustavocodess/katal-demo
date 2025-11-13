/// <reference types="react" />
import { BaseProps, Overwrite } from '@amzn/katal-wc-react-wrapper';
export declare const KatActivityList: import("react").ForwardRefExoticComponent<Omit<BaseProps<import("../es/activity-list").KatActivityList>, never> & KatActivityList._OwnProps & {
    children?: import("react").ReactNode;
} & import("react").RefAttributes<import("../es/activity-list").KatActivityList>>;
export declare namespace KatActivityList {
    /** The type of the underlying html element or custom element. */
    type Element = import('../es/activity-list').KatActivityList;
    interface _OwnProps {
        /** The title of the module, summarizing the content it contains. */
        header: string;
        /** A secondary text area for secondary or clarifying information, such as a "last updated" timestamp. */
        subheader: string;
    }
    type Props = Overwrite<BaseProps<Element>, _OwnProps>;
}
