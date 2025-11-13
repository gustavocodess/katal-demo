/// <reference types="react" />
import { BaseProps, Overwrite } from '@amzn/katal-wc-react-wrapper';
export declare const KatPageHeaderPageActions: import("react").ForwardRefExoticComponent<Omit<BaseProps<import("../es/page-header").KatPageHeaderPageActions>, never> & KatPageHeaderPageActions._OwnProps & {
    children?: import("react").ReactNode;
} & import("react").RefAttributes<import("../es/page-header").KatPageHeaderPageActions>>;
export declare namespace KatPageHeaderPageActions {
    /** The type of the underlying html element or custom element. */
    type Element = import('../es/page-header').KatPageHeaderPageActions;
    interface _OwnProps {
    }
    type Props = Overwrite<BaseProps<Element>, _OwnProps>;
}
