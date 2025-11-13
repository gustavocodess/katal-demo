/// <reference types="react" />
import { BaseProps, Overwrite } from '@amzn/katal-wc-react-wrapper';
export declare const KatBlueprintManageEntityListOverview: import("react").ForwardRefExoticComponent<Omit<BaseProps<import("../es/blueprint-manage-entity-list").KatBlueprintManageEntityListOverview>, never> & KatBlueprintManageEntityListOverview._OwnProps & {
    children?: import("react").ReactNode;
} & import("react").RefAttributes<import("../es/blueprint-manage-entity-list").KatBlueprintManageEntityListOverview>>;
export declare namespace KatBlueprintManageEntityListOverview {
    /** The type of the underlying html element or custom element. */
    type Element = import('../es/blueprint-manage-entity-list').KatBlueprintManageEntityListOverview;
    interface _OwnProps {
    }
    type Props = Overwrite<BaseProps<Element>, _OwnProps>;
}
