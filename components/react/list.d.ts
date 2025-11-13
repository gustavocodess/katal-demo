/// <reference types="react" />
import { BaseProps, Overwrite } from '@amzn/katal-wc-react-wrapper';
export declare const KatList: import("react").ForwardRefExoticComponent<Omit<BaseProps<import("../es/list").KatList>, never> & KatList._OwnProps & {
    children?: import("react").ReactNode;
} & import("react").RefAttributes<import("../es/list").KatList>>;
export declare namespace KatList {
    /** The type of the underlying html element or custom element. */
    type Element = import('../es/list').KatList;
    interface _OwnProps {
        /** This is the type of list - Default is unordered */
        variant: Variant;
    }
    type Props = Overwrite<BaseProps<Element>, _OwnProps>;
    type Variant = 
    /** Bulleted list */
    'bullet'
    /** Checked list */
     | 'checkmark'
    /** Ordered List */
     | 'ordered'
    /** Unordered List - Default */
     | 'unordered';
}
