/// <reference types="react" />
import { BaseProps, Overwrite } from '@amzn/katal-wc-react-wrapper';
export declare const KatPageHeaderAlerts: import("react").ForwardRefExoticComponent<Omit<BaseProps<import("../es/page-header").KatPageHeaderAlerts>, never> & KatPageHeaderAlerts._OwnProps & {
    children?: import("react").ReactNode;
} & import("react").RefAttributes<import("../es/page-header").KatPageHeaderAlerts>>;
export declare namespace KatPageHeaderAlerts {
    /** The type of the underlying html element or custom element. */
    type Element = import('../es/page-header').KatPageHeaderAlerts;
    interface _OwnProps {
    }
    type Props = Overwrite<BaseProps<Element>, _OwnProps>;
}
