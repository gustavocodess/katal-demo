/// <reference types="react" />
import { BaseProps, Overwrite } from '@amzn/katal-wc-react-wrapper';
export declare const KatBlueprintManageEntityList: import("react").ForwardRefExoticComponent<Omit<BaseProps<import("../es/blueprint-manage-entity-list").KatBlueprintManageEntityList>, never> & KatBlueprintManageEntityList._OwnProps & {
    children?: import("react").ReactNode;
} & import("react").RefAttributes<import("../es/blueprint-manage-entity-list").KatBlueprintManageEntityList>>;
export declare namespace KatBlueprintManageEntityList {
    /** The type of the underlying html element or custom element. */
    type Element = import('../es/blueprint-manage-entity-list').KatBlueprintManageEntityList;
    interface _OwnProps {
    }
    type Props = Overwrite<BaseProps<Element>, _OwnProps>;
}
