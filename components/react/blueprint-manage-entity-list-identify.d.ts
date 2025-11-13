/// <reference types="react" />
import { BaseProps, Overwrite } from '@amzn/katal-wc-react-wrapper';
export declare const KatBlueprintManageEntityListIdentify: import("react").ForwardRefExoticComponent<Omit<BaseProps<import("../es/blueprint-manage-entity-list").KatBlueprintManageEntityListIdentify>, never> & KatBlueprintManageEntityListIdentify._OwnProps & {
    children?: import("react").ReactNode;
} & import("react").RefAttributes<import("../es/blueprint-manage-entity-list").KatBlueprintManageEntityListIdentify>>;
export declare namespace KatBlueprintManageEntityListIdentify {
    /** The type of the underlying html element or custom element. */
    type Element = import('../es/blueprint-manage-entity-list').KatBlueprintManageEntityListIdentify;
    interface _OwnProps {
    }
    type Props = Overwrite<BaseProps<Element>, _OwnProps>;
}
