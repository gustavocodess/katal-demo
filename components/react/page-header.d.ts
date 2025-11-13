/// <reference types="react" />
import { BaseProps, Overwrite } from '@amzn/katal-wc-react-wrapper';
export declare const KatPageHeader: import("react").ForwardRefExoticComponent<Omit<BaseProps<import("../es/page-header").KatPageHeader>, never> & KatPageHeader._OwnProps & {
    children?: import("react").ReactNode;
} & import("react").RefAttributes<import("../es/page-header").KatPageHeader>>;
export declare namespace KatPageHeader {
    /** The type of the underlying html element or custom element. */
    type Element = import('../es/page-header').KatPageHeader;
    interface _OwnProps {
        /** Header that will be displayed. */
        header?: string;
        /** Header that will be displayed. */
        subheader?: string;
    }
    type Props = Overwrite<BaseProps<Element>, _OwnProps>;
}
