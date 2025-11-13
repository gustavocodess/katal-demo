/// <reference types="react" />
import { BaseProps, Overwrite } from '@amzn/katal-wc-react-wrapper';
export declare const KatBlueprintWorkflowIdentify: import("react").ForwardRefExoticComponent<Omit<BaseProps<import("../es/blueprint-workflow").KatBlueprintWorkflowIdentify>, never> & KatBlueprintWorkflowIdentify._OwnProps & {
    children?: import("react").ReactNode;
} & import("react").RefAttributes<import("../es/blueprint-workflow").KatBlueprintWorkflowIdentify>>;
export declare namespace KatBlueprintWorkflowIdentify {
    /** The type of the underlying html element or custom element. */
    type Element = import('../es/blueprint-workflow').KatBlueprintWorkflowIdentify;
    interface _OwnProps {
    }
    type Props = Overwrite<BaseProps<Element>, _OwnProps>;
}
