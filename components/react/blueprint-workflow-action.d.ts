/// <reference types="react" />
import { BaseProps, Overwrite } from '@amzn/katal-wc-react-wrapper';
export declare const KatBlueprintWorkflowAction: import("react").ForwardRefExoticComponent<Omit<BaseProps<import("../es/blueprint-workflow").KatBlueprintWorkflowAction>, never> & KatBlueprintWorkflowAction._OwnProps & {
    children?: import("react").ReactNode;
} & import("react").RefAttributes<import("../es/blueprint-workflow").KatBlueprintWorkflowAction>>;
export declare namespace KatBlueprintWorkflowAction {
    /** The type of the underlying html element or custom element. */
    type Element = import('../es/blueprint-workflow').KatBlueprintWorkflowAction;
    interface _OwnProps {
    }
    type Props = Overwrite<BaseProps<Element>, _OwnProps>;
}
