/// <reference types="react" />
import { BaseProps, Overwrite } from '@amzn/katal-wc-react-wrapper';
export declare const KatBlueprintWorkflow: import("react").ForwardRefExoticComponent<Omit<BaseProps<import("../es/blueprint-workflow").KatBlueprintWorkflow>, never> & KatBlueprintWorkflow._OwnProps & {
    children?: import("react").ReactNode;
} & import("react").RefAttributes<import("../es/blueprint-workflow").KatBlueprintWorkflow>>;
export declare namespace KatBlueprintWorkflow {
    /** The type of the underlying html element or custom element. */
    type Element = import('../es/blueprint-workflow').KatBlueprintWorkflow;
    interface _OwnProps {
    }
    type Props = Overwrite<BaseProps<Element>, _OwnProps>;
}
