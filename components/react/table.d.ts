/// <reference types="react" />
import { BaseProps, Overwrite } from '@amzn/katal-wc-react-wrapper';
export declare const KatTable: import("react").ForwardRefExoticComponent<Omit<BaseProps<import("../es/table").KatTable>, never> & KatTable._OwnProps & {
    children?: import("react").ReactNode;
} & import("react").RefAttributes<import("../es/table").KatTable>>;
export declare namespace KatTable {
    /** The type of the underlying html element or custom element. */
    type Element = import('../es/table').KatTable;
    interface _OwnProps {
    }
    type Props = Overwrite<BaseProps<Element>, _OwnProps>;
}
