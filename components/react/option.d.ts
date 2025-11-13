/// <reference types="react" />
import { BaseProps, Overwrite } from '@amzn/katal-wc-react-wrapper';
export declare const KatOption: import("react").ForwardRefExoticComponent<Omit<BaseProps<import("../es/dropdown").KatOption>, never> & KatOption._OwnProps & {
    children?: import("react").ReactNode;
} & import("react").RefAttributes<import("../es/dropdown").KatOption>>;
export declare namespace KatOption {
    /** The type of the underlying html element or custom element. */
    type Element = import('../es/dropdown').KatOption;
    interface _OwnProps {
        /** A disabled option displays in dimmed text and can't be selected. */
        disabled?: boolean;
        /** Internal property, indicates whether the checkbox in multiple mode shall be checked fully or partially. Used for Select All option. */
        indeterminate?: boolean;
        /** Indicates whether the dropdown should allow multiple selections. */
        multiple?: boolean;
        /** Role attribute, used in place of HTML semantics. */
        role?: string;
        /** The search key used to override the search behavior of this option. When the dropdown is searchable and this field is present it will be used instead of the textContent for searching. */
        searchkey?: string;
        /** Whether the option is selected or not. */
        selected?: boolean;
        /** The value of the option. Will be the value of the dropdown when this option is selected. */
        value?: string;
    }
    type Props = Overwrite<BaseProps<Element>, _OwnProps>;
}
