/// <reference types="react" />
import { BaseProps, Overwrite } from '@amzn/katal-wc-react-wrapper';
export declare const KatBlueprintManageEntityListAction: import("react").ForwardRefExoticComponent<Omit<BaseProps<import("../es/blueprint-manage-entity-list").KatBlueprintManageEntityListAction>, never> & KatBlueprintManageEntityListAction._OwnProps & {
    children?: import("react").ReactNode;
} & import("react").RefAttributes<import("../es/blueprint-manage-entity-list").KatBlueprintManageEntityListAction>>;
export declare namespace KatBlueprintManageEntityListAction {
    /** The type of the underlying html element or custom element. */
    type Element = import('../es/blueprint-manage-entity-list').KatBlueprintManageEntityListAction;
    interface _OwnProps {
    }
    type Props = Overwrite<BaseProps<Element>, _OwnProps>;
}
