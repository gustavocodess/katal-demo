/// <reference types="react" />
import { BaseProps, Overwrite } from '@amzn/katal-wc-react-wrapper';
export declare const KatPopoverHide: import("react").ForwardRefExoticComponent<Omit<BaseProps<import("../es/popover").KatPopoverHide>, never> & KatPopoverHide._OwnProps & {
    children?: import("react").ReactNode;
} & import("react").RefAttributes<import("../es/popover").KatPopoverHide>>;
export declare namespace KatPopoverHide {
    /** The type of the underlying html element or custom element. */
    type Element = import('../es/popover').KatPopoverHide;
    interface _OwnProps {
    }
    type Props = Overwrite<BaseProps<Element>, _OwnProps>;
}
