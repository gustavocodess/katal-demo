/// <reference types="react" />
import { BaseProps, Overwrite } from '@amzn/katal-wc-react-wrapper';
export declare const KatBlueprintManageEntityListFocus: import("react").ForwardRefExoticComponent<Omit<BaseProps<import("../es/blueprint-manage-entity-list").KatBlueprintManageEntityListFocus>, never> & KatBlueprintManageEntityListFocus._OwnProps & {
    children?: import("react").ReactNode;
} & import("react").RefAttributes<import("../es/blueprint-manage-entity-list").KatBlueprintManageEntityListFocus>>;
export declare namespace KatBlueprintManageEntityListFocus {
    /** The type of the underlying html element or custom element. */
    type Element = import('../es/blueprint-manage-entity-list').KatBlueprintManageEntityListFocus;
    interface _OwnProps {
    }
    type Props = Overwrite<BaseProps<Element>, _OwnProps>;
}
