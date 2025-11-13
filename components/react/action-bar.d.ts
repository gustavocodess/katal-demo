/// <reference types="react" />
import { BaseProps, Overwrite } from '@amzn/katal-wc-react-wrapper';
export declare const KatActionBar: import("react").ForwardRefExoticComponent<Omit<BaseProps<import("../es/action-bar").KatActionBar>, never> & KatActionBar._OwnProps & {
    children?: import("react").ReactNode;
} & import("react").RefAttributes<import("../es/action-bar").KatActionBar>>;
export declare namespace KatActionBar {
    /** The type of the underlying html element or custom element. */
    type Element = import('../es/action-bar').KatActionBar;
    interface _OwnProps {
        /** Low priority action buttons. */
        actions?: React.ReactNode;
    }
    type Props = Overwrite<BaseProps<Element>, _OwnProps>;
}
