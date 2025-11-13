/// <reference types="react" />
import { BaseProps, Overwrite } from '@amzn/katal-wc-react-wrapper';
export declare const KatPageHeaderUtilityLinks: import("react").ForwardRefExoticComponent<Omit<BaseProps<import("../es/page-header").KatPageHeaderUtilityLinks>, never> & KatPageHeaderUtilityLinks._OwnProps & {
    children?: import("react").ReactNode;
} & import("react").RefAttributes<import("../es/page-header").KatPageHeaderUtilityLinks>>;
export declare namespace KatPageHeaderUtilityLinks {
    /** The type of the underlying html element or custom element. */
    type Element = import('../es/page-header').KatPageHeaderUtilityLinks;
    interface _OwnProps {
    }
    type Props = Overwrite<BaseProps<Element>, _OwnProps>;
}
