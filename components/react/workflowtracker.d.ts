/// <reference types="react" />
import { BaseProps, TypedCustomEvent, Overwrite } from '@amzn/katal-wc-react-wrapper';
export declare const KatWorkflowtracker: import("react").ForwardRefExoticComponent<Omit<BaseProps<import("../es/workflowtracker").KatWorkflowtracker>, "onClick"> & KatWorkflowtracker._OwnProps & {
    children?: import("react").ReactNode;
} & import("react").RefAttributes<import("../es/workflowtracker").KatWorkflowtracker>>;
export declare namespace KatWorkflowtracker {
    /** The type of the underlying html element or custom element. */
    type Element = import('../es/workflowtracker').KatWorkflowtracker;
    interface _OwnProps {
        /** Set the orientation of the workflow */
        layout?: Layout;
        /** Set the mode of the workflow */
        mode?: Mode;
        /** Setting to true will cause the workflow tracker to collapse on small width screens (720px) */
        responsive?: boolean;
        /** An array of states to display the linear steps, in desired order. Valid states are "todo", "in-progress", "complete", or "error". Defaults to "todo" */
        steps: any;
        onClick?: (e: ClickEvent) => void;
    }
    type Props = Overwrite<BaseProps<Element>, _OwnProps>;
    type ClickEvent = TypedCustomEvent<Element, any>;
    type Layout = 
    /** (default) */
    'horizontal'
    /**  */
     | 'vertical';
    type Mode = 
    /** The workflowtracker will allow custom logic to control the progress */
    'custom'
    /** The workflowtracker will only move forward, going back to a completed step will require the user to revisit previously completed steps */
     | 'linear';
}
