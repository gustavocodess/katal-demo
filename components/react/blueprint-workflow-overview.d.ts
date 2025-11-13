/// <reference types="react" />
import { BaseProps, Overwrite } from '@amzn/katal-wc-react-wrapper';
export declare const KatBlueprintWorkflowOverview: import("react").ForwardRefExoticComponent<Omit<BaseProps<import("../es/blueprint-workflow").KatBlueprintWorkflowOverview>, never> & KatBlueprintWorkflowOverview._OwnProps & {
    children?: import("react").ReactNode;
} & import("react").RefAttributes<import("../es/blueprint-workflow").KatBlueprintWorkflowOverview>>;
export declare namespace KatBlueprintWorkflowOverview {
    /** The type of the underlying html element or custom element. */
    type Element = import('../es/blueprint-workflow').KatBlueprintWorkflowOverview;
    interface _OwnProps {
    }
    type Props = Overwrite<BaseProps<Element>, _OwnProps>;
}
