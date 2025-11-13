/// <reference types="react" />
import { BaseProps, Overwrite } from '@amzn/katal-wc-react-wrapper';
export declare const KatPageHeaderUtilityActions: import("react").ForwardRefExoticComponent<Omit<BaseProps<import("../es/page-header").KatPageHeaderUtilityActions>, never> & KatPageHeaderUtilityActions._OwnProps & {
    children?: import("react").ReactNode;
} & import("react").RefAttributes<import("../es/page-header").KatPageHeaderUtilityActions>>;
export declare namespace KatPageHeaderUtilityActions {
    /** The type of the underlying html element or custom element. */
    type Element = import('../es/page-header').KatPageHeaderUtilityActions;
    interface _OwnProps {
    }
    type Props = Overwrite<BaseProps<Element>, _OwnProps>;
}
