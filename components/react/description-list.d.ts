/// <reference types="react" />
import { BaseProps, Overwrite } from '@amzn/katal-wc-react-wrapper';
export declare const KatDescriptionList: import("react").ForwardRefExoticComponent<Omit<BaseProps<import("../es/description-list").KatDescriptionList>, never> & KatDescriptionList._OwnProps & {
    children?: import("react").ReactNode;
} & import("react").RefAttributes<import("../es/description-list").KatDescriptionList>>;
export declare namespace KatDescriptionList {
    /** The type of the underlying html element or custom element. */
    type Element = import('../es/description-list').KatDescriptionList;
    interface _OwnProps {
        /** Display the description list vertically. */
        vertical?: boolean;
    }
    type Props = Overwrite<BaseProps<Element>, _OwnProps>;
}
