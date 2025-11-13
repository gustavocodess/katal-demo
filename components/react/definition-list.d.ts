/// <reference types="react" />
import { BaseProps, Overwrite } from '@amzn/katal-wc-react-wrapper';
export declare const KatDefinitionList: import("react").ForwardRefExoticComponent<Omit<BaseProps<import("../es/definition-list").KatDefinitionList>, never> & KatDefinitionList._OwnProps & {
    children?: import("react").ReactNode;
} & import("react").RefAttributes<import("../es/definition-list").KatDefinitionList>>;
export declare namespace KatDefinitionList {
    /** The type of the underlying html element or custom element. */
    type Element = import('../es/definition-list').KatDefinitionList;
    interface _OwnProps {
        /** Display the definition list vertically. */
        vertical?: boolean;
    }
    type Props = Overwrite<BaseProps<Element>, _OwnProps>;
}
