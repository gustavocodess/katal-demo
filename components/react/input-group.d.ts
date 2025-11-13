/// <reference types="react" />
import { BaseProps, Overwrite } from '@amzn/katal-wc-react-wrapper';
export declare const KatInputGroup: import("react").ForwardRefExoticComponent<Omit<BaseProps<import("../es/input-group").KatInputGroup>, never> & KatInputGroup._OwnProps & {
    children?: import("react").ReactNode;
} & import("react").RefAttributes<import("../es/input-group").KatInputGroup>>;
export declare namespace KatInputGroup {
    /** The type of the underlying html element or custom element. */
    type Element = import('../es/input-group').KatInputGroup;
    interface _OwnProps {
        /** The size of the selected option. */
        size?: Size;
    }
    type Props = Overwrite<BaseProps<Element>, _OwnProps>;
    type Size = 
    /** Large input group box - Default */
    'large'
    /** Small input group box */
     | 'small';
}
