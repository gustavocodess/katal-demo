/// <reference types="react" />
import { BaseProps, Overwrite } from '@amzn/katal-wc-react-wrapper';
export declare const KatBlueprintWorkflowFocus: import("react").ForwardRefExoticComponent<Omit<BaseProps<import("../es/blueprint-workflow").KatBlueprintWorkflowFocus>, never> & KatBlueprintWorkflowFocus._OwnProps & {
    children?: import("react").ReactNode;
} & import("react").RefAttributes<import("../es/blueprint-workflow").KatBlueprintWorkflowFocus>>;
export declare namespace KatBlueprintWorkflowFocus {
    /** The type of the underlying html element or custom element. */
    type Element = import('../es/blueprint-workflow').KatBlueprintWorkflowFocus;
    interface _OwnProps {
    }
    type Props = Overwrite<BaseProps<Element>, _OwnProps>;
}
