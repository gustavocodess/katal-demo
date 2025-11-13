/// <reference types="react" />
import { BaseProps, Overwrite } from '@amzn/katal-wc-react-wrapper';
export declare const KatStatustracker: import("react").ForwardRefExoticComponent<Omit<BaseProps<import("../es/statustracker").KatStatustracker>, never> & KatStatustracker._OwnProps & {
    children?: import("react").ReactNode;
} & import("react").RefAttributes<import("../es/statustracker").KatStatustracker>>;
export declare namespace KatStatustracker {
    /** The type of the underlying html element or custom element. */
    type Element = import('../es/statustracker').KatStatustracker;
    interface _OwnProps {
        /** An array of states to display the linear steps, in desired order. Valid states are "complete", "error", or "todo" */
        steps: any;
    }
    type Props = Overwrite<BaseProps<Element>, _OwnProps>;
}
